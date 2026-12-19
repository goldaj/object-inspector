package fr.goldaj.quai13;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.view.ViewGroup;
import java.io.InputStream;
public class MainActivity extends Activity {
 @Override public void onCreate(Bundle state) {
  super.onCreate(state);
  WebView web=new WebView(this);
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setDomStorageEnabled(true);
  web.getSettings().setAllowFileAccess(false);
  web.getSettings().setAllowContentAccess(false);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return !"quai13.local".equals(r.getUrl().getHost());}
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
    if(!"https".equals(r.getUrl().getScheme())||!"quai13.local".equals(r.getUrl().getHost()))return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",java.util.Collections.emptyMap(),null);
    String p=r.getUrl().getPath(); if(p==null||p.contains(".."))return null;
    p=p.substring(1); if(p.isEmpty())p="index.html";
    try { InputStream in=getAssets().open(p); String mime=p.endsWith(".js")?"text/javascript":p.endsWith(".css")?"text/css":p.endsWith(".webmanifest")?"application/manifest+json":p.endsWith(".svg")?"image/svg+xml":p.endsWith(".webp")?"image/webp":p.endsWith(".png")?"image/png":p.endsWith(".html")?"text/html":"application/octet-stream";return new WebResourceResponse(mime,"UTF-8",in); } catch(Exception e){return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",java.util.Collections.emptyMap(),null);}
   }
  });
  setContentView(web,new ViewGroup.LayoutParams(-1,-1));
  web.loadUrl("https://quai13.local/index.html");
 }
}
