"""Render 24 lossless-alpha views of each 3D collectible for the canvas fallback.

Requires Linux EGL/GLES 2 (Mesa), Python with NumPy and Pillow, and Node.js.
  node tools/export-turntables.mjs /tmp/quai-seeds
  python tools/render-turntables.py /tmp/quai-seeds
Optional arguments after the cache select particular item keys.
"""

import ctypes as c
import json
import math
import os
from pathlib import Path
import re
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path(sys.argv[1])
KEYS = sys.argv[2:] or sorted(f.stem for f in CACHE.glob('*.bin'))
DEST = ROOT / 'dist' / 'turntables'
MAX_TILE = 512
SUPERSAMPLE = 2
TUTORIAL_TILE = 360
COLUMNS = 6
ROWS = 4
os.environ.setdefault('EGL_PLATFORM','surfaceless')
os.environ.setdefault('LP_NUM_THREADS','2')

# ctypes is sufficient because the offline renderer only needs one shader/program,
# one transparent framebuffer, packed vertex buffers, and a few label textures.
E = c.CDLL('libEGL.so.1')
G = c.CDLL('libGLESv2.so.2')
P,I,U,F,CP = c.c_void_p,c.c_int,c.c_uint,c.c_float,c.c_char_p
IP,UP,FP = c.POINTER(I),c.POINTER(U),c.POINTER(F)

def entry(lib, name, result, *args):
    fn = getattr(lib,name)
    fn.restype, fn.argtypes = result,args
    return fn

def ints(*values): return (I*len(values))(*values)

def initialize():
    d=entry(E,'eglGetDisplay',P,P)(None)
    major,minor=I(),I()
    assert entry(E,'eglInitialize',U,P,IP,IP)(d,c.byref(major),c.byref(minor)),'No EGL display'
    assert entry(E,'eglBindAPI',U,U)(0x30A0)
    config,count=P(),I()
    attrs=ints(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038)
    assert entry(E,'eglChooseConfig',U,P,IP,c.POINTER(P),I,IP)(d,attrs,c.byref(config),1,c.byref(count)) and count.value
    extent=MAX_TILE*SUPERSAMPLE
    surface=entry(E,'eglCreatePbufferSurface',P,P,P,IP)(d,config,ints(0x3057,extent,0x3056,extent,0x3038))
    context=entry(E,'eglCreateContext',P,P,P,P,IP)(d,config,None,ints(0x3098,2,0x3038))
    assert entry(E,'eglMakeCurrent',U,P,P,P,P)(d,surface,surface,context),'EGL context'

def gl(name, result, *args): return entry(G,'gl'+name,result,*args)

def compile_program():
    js=(ROOT/'dist'/'render.js').read_text()
    prog=gl('CreateProgram',U)()
    for kind,token in [(0x8B31,'vertexSource'),(0x8B30,'fragmentSource')]:
        shader=gl('CreateShader',U,U)(kind)
        source=re.search(r'const '+token+r'\s*=\s*`(.*?)`;',js,re.S)[1]
        # Frames use an orthographic lens, so every normal sees the same eye direction.
        # Keep world-space distance for the app shader’s ambient fog.
        if token=='fragmentSource':
            source=source.replace('v=normalize(uEye-vWorld)','v=vec3(0.,0.165048,0.986286)')
        src=CP(source.encode())
        gl('ShaderSource',None,U,I,c.POINTER(CP),IP)(shader,1,c.byref(src),None)
        gl('CompileShader',None,U)(shader)
        ok=I()
        gl('GetShaderiv',None,U,U,IP)(shader,0x8B81,c.byref(ok))
        if not ok.value:
            buf=c.create_string_buffer(2048)
            gl('GetShaderInfoLog',None,U,I,IP,P)(shader,len(buf),None,buf)
            raise RuntimeError(buf.value)
        gl('AttachShader',None,U,U)(prog,shader)
    gl('LinkProgram',None,U)(prog)
    ok=I()
    gl('GetProgramiv',None,U,U,IP)(prog,0x8B82,c.byref(ok))
    if not ok.value: raise RuntimeError('Program link failed')
    gl('UseProgram',None,U)(prog)
    return prog

initialize()
program=compile_program()
uniforms={s:gl('GetUniformLocation',I,U,CP)(program,('u'+s).encode()) for s in ['Ambient','Texture','Vp','Eye','Model','Normal','Sign']}
attributes=[gl('GetAttribLocation',I,U,CP)(program,s.encode()) for s in ('aPos','aNormal','aColor','aUv')]
gl('Enable',None,U)(0xB71)
gl('DepthFunc',None,U)(0x203)
gl('BlendFuncSeparate',None,U,U,U,U)(0x302,0x303,1,0x303)
gl('Uniform1f',None,I,F)(uniforms['Ambient'],1.2)
gl('Uniform1i',None,I,I)(uniforms['Texture'],0)
gl('ClearColor',None,F,F,F,F)(0,0,0,0)

def matrix(name, m):
    contiguous=np.ascontiguousarray(m.T,dtype='f')
    gl('UniformMatrix'+str(len(m))+'fv',None,I,I,U,FP)(uniforms[name],1,0,contiguous.ctypes.data_as(FP))

def buffer(values):
    arr=np.asarray(values,dtype=np.float32)
    buf=U()
    gl('GenBuffers',None,I,UP)(1,c.byref(buf))
    gl('BindBuffer',None,U,U)(0x8892,buf)
    gl('BufferData',None,U,c.c_size_t,P,U)(0x8892,arr.nbytes,arr.ctypes.data,0x88E4)
    return buf

def draw(buf,length):
    gl('BindBuffer',None,U,U)(0x8892,buf)
    for attr, count, offset in zip(attributes,[3,3,3,2],[0,3,6,9]):
        gl('EnableVertexAttribArray',None,U)(attr)
        gl('VertexAttribPointer',None,U,I,U,U,I,P)(attr,count,0x1406,0,44,offset*4)
    gl('DrawArrays',None,U,I,I)(4,0,length)

def texture(image):
    arr=np.array(image,dtype=np.uint8)
    tex=U()
    gl('GenTextures',None,I,UP)(1,c.byref(tex))
    gl('BindTexture',None,U,U)(0xDE1,tex)
    gl('TexImage2D',None,U,I,I,I,I,I,U,U,P)(0xDE1,0,0x1908,image.width,image.height,0,0x1908,0x1401,arr.ctypes.data)
    for parameter,value in [(0x2801,0x2601),(0x2800,0x2601),(0x2802,0x812F),(0x2803,0x812F)]:
        gl('TexParameteri',None,U,U,I)(0xDE1,parameter,value)
    return tex

def label_texture(label):
    height=160
    width=max(24,round(height*label['width']/label['height']))
    background=label['background']
    image=Image.new('RGBA',(width,height),background if background and background!='transparent' else (0,0,0,0))
    pen=ImageDraw.Draw(image)
    lines=label['text'].splitlines() or ['']
    font_path='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc' if any(ord(ch)>0x3000 for ch in label['text']) else '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
    font=ImageFont.truetype(font_path,round(height*.845/len(lines)))
    biggest=max(1,*[pen.textlength(line,font=font) for line in lines])
    if biggest>width*.96: font=ImageFont.truetype(font_path,max(6,int(font.size*width*.96/biggest)))
    for i,line in enumerate(lines):
        left,top,right,bottom=pen.textbbox((0,0),line,font=font)
        y=(height-bottom-top)/2+(i-(len(lines)-1)/2)*font.size*1.08
        pen.text(((width-right-left)/2,y),line,font=font,fill=label['foreground'])
    return texture(image)

WHITE=texture(Image.new('RGBA',(1,1),'white'))

def render(key):
    size=MAX_TILE if '-d' in key else TUTORIAL_TILE
    high=size*SUPERSAMPLE
    vertices=np.fromfile(CACHE/(key+'.bin'),dtype='f')
    buf=buffer(vertices)
    labels=[(buffer(v['data']),label_texture(v)) for v in json.loads((CACHE/(key+'.json')).read_text())]
    atlas=Image.new('RGBA',(size*COLUMNS,size*ROWS))
    gl('Viewport',None,I,I,I,I)(0,0,high,high)
    elevation=math.radians(9.5)
    eye=np.array([0.,np.sin(elevation),np.cos(elevation)])
    right=np.array([1.,0.,0.])
    up=np.cross(eye,right)
    points=vertices.reshape(-1,11)[:,:3]
    radius=np.linalg.norm(points[:,[0,2]],axis=1)
    low=float(np.min(points[:,1]*np.cos(elevation)-radius*np.sin(elevation)))
    top=float(np.max(points[:,1]*np.cos(elevation)+radius*np.sin(elevation)))
    target=np.array([0.,(low+top)*.5/np.cos(elevation),0.])
    scale=.916/max(float(radius.max()),(top-low)*.5)
    proj=np.eye(4)
    for i,(vec,k) in enumerate([(right,scale),(up,scale),(eye,-.125)]):
        proj[i,:3]=vec*k
        proj[i,3]=-np.dot(target,vec)*k
    matrix('Vp',proj)
    gl('Uniform3f',None,I,F,F,F)(uniforms['Eye'],*(target+eye*5.5))
    pix=np.empty((high,high,4),dtype=np.uint8)
    for frame in range(COLUMNS*ROWS):
        angle=frame*math.pi/12
        cs,sn=np.cos(angle),np.sin(angle)
        model=np.array([[cs,0,sn,0],[0,1,0,0],[-sn,0,cs,0],[0,0,0,1]])
        matrix('Model',model)
        matrix('Normal',model[:3,:3])
        gl('Clear',None,U)(0x4100)
        gl('Disable',None,U)(0xBE2)
        gl('Uniform1i',None,I,I)(uniforms['Sign'],0)
        gl('BindTexture',None,U,U)(0xDE1,WHITE)
        draw(buf,len(vertices)//11)
        gl('Enable',None,U)(0xBE2)
        gl('Enable',None,U)(0x8037)
        gl('PolygonOffset',None,F,F)(-1,-1)
        gl('Uniform1i',None,I,I)(uniforms['Sign'],1)
        for label,tex in labels:
            gl('BindTexture',None,U,U)(0xDE1,tex)
            draw(label,6)
        gl('Disable',None,U)(0x8037)
        gl('ReadPixels',None,I,I,I,I,U,U,P)(0,0,high,high,0x1908,0x1401,pix.ctypes.data)
        tile=Image.fromarray(pix[::-1]).resize((size,size),Image.Resampling.LANCZOS)
        bounds=tile.getchannel('A').getbbox()
        if not bounds or min(bounds[0],bounds[1],size-bounds[2],size-bounds[3])<4:
            raise RuntimeError(f'{key} clips the edge at view {frame}: {bounds}')
        atlas.paste(tile,(frame%COLUMNS*size,frame//COLUMNS*size))
    out=DEST/(key+'.webp')
    pending=out.with_suffix('.tmp')
    atlas.save(pending,format='WEBP',quality=89,alpha_quality=100,method=4)
    with Image.open(pending) as check:
        assert check.size==atlas.size and check.mode=='RGBA' and max(check.size)<=4096
    pending.replace(out)
    for label,tex in labels:
        gl('DeleteBuffers',None,I,UP)(1,c.byref(label))
        gl('DeleteTextures',None,I,UP)(1,c.byref(tex))
    gl('DeleteBuffers',None,I,UP)(1,c.byref(buf))
    print(f'{key}: {size}px per frame, {out.stat().st_size:,} bytes',flush=True)

DEST.mkdir(parents=True,exist_ok=True)
for key in KEYS: render(key)
