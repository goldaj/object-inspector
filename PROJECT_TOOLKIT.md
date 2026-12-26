# Contrôler le manifeste et les trois icônes de Quai 13

Base de comparaison sur `feat/quai13-three-travelers` au commit `6b651b89d2012ef5683bb3a56fc8287846bbb662`. Le 26 décembre 2026, capacité `web-pwa-manifest-contract` vérifiée sur Agent Toolkit 0.11.1 au commit `523e0e49f1f8b31658f267d4bbf9733318e4a02c`. Contrôle local facultatif avec Git et un clone privé autorisé. Aucun accès privé requis dans la CI publique.

## Reproduire depuis la racine

```powershell
$env:AGENT_TOOLKIT_DIR = 'D:\chemin\agent-toolkit'
npm test
python -B tools/check_toolkit.py
```

Windows, Python 3.11.1 et Node 24.22.3. Les objets Git épinglés sont chargés en mémoire. Le profil vérifie les deux couleurs et les trois déclarations. Les dimensions des en-têtes concordent avec Pillow et les tailles annoncées, 192 × 192 et deux fois 512 × 512. Une icône manquante, une mauvaise couleur et une taille incorrecte sont rejetées. Les 18 tests Node de la branche active passent avant et après. Les 30 fichiers JavaScript de dist passent le contrôle syntaxique.

Aucun ancien vérificateur de manifeste dédié retrouvé. Comparaison avec les fichiers de la branche et une lecture indépendante, sans modification de dist. Les en-têtes ne garantissent pas la qualité du rendu. Le job de publication Pages dépend du build avec les deux tests Chromium. Vérifier les deux workflows du commit de fusion. Aucune recette physique ou changement du site privé. Pour le retour immédiat, lancer uniquement la première commande.

## Maintenance

Le profil reste dans ce dépôt. Aucun changement de l’outil générique. Conserver les deux commandes, vérifier le catalogue, les tests et les écarts avant un changement de SHA. Aucune synchronisation automatique. La réversion de la PR retire uniquement le contrôle optionnel et sa documentation.
