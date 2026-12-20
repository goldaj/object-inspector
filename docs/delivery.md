# Livrable et migration

**Version web active (20 décembre 2026)** : voir [la passation](HANDOFF.md) pour le commit déployé, les pipelines, les tests et la procédure de reprise actuelle. Les sections suivantes documentent l’import historique de l’édition 3, non l’état de la branche active.

## Édition existante
- Site privé : https://quai-13-gare-aoba.mellowclover8.chatgpt.site/
- Édition 3, publication confirmée le 7 décembre 2026.
- Commit source historique rapporté par Sites : 5b66c2922997d4c107809884732ed02610616e65.
- Archive historique utilisée pour publication : quai13-edition3-deployment.tar.gz.
- Les identifiants et noms ci-dessus sont des références de provenance, pas des fichiers importés ou vérifiés dans ce dépôt.

## État de la migration

Les fichiers statiques de la révision Site `5b66c2922997d4c107809884732ed02610616e65` ont été récupérés depuis son dépôt source. `dist/` contient les sources JavaScript, HTML et CSS et les médias de l'édition 3, inchangés. `tests/` et `tools/` proviennent de la même révision. La configuration d'hébergement propre à Site a été exclue et le Site privé n'a pas été modifié.

- [Livrable web de l'édition 3](../releases/quai13-edition3-web.zip), 470 402 octets.
- SHA-256 : `2526d13bd6ab946404c0436d172f9b6f0f41097adf9f4abccaebfd95fea3515b`.
- Les fichiers du ZIP correspondent octet pour octet à ceux de `dist/`. Il ne s'agit pas de l'archive interne de déploiement, ni d'un APK.
- Aucune compilation nécessaire. Depuis le dépôt : `python3 -m http.server 8000 --directory dist`. Depuis le ZIP extrait : servir son dossier avec la même commande sans `--directory dist`.
- Huit tests Node réussis, notamment les gestes tactiles, les sauvegardes et les 80 dossiers de l'édition 3. Références locales des ressources et intégrité du ZIP vérifiées. Pas de test sur téléphone Android physique pour cet import.
- Les évolutions de difficulté postérieures à l'édition 3 (dont limiter les voyageurs et la lecture) restent au backlog. L'import n'en change aucune.

## Procédure de reprise
1. Depuis une session autorisée à accéder au projet Sites, obtenir le dépôt source original et le dernier build réellement publié. Récupérer le commit historique, inventaire des fichiers et assets, données des dossiers, configuration et commandes de compilation.
2. Examiner licences et données sensibles avant import dans ce dépôt public. Ne pas inclure les identifiants d'authentification, jetons de publication ou données personnelles.
3. Importer sans réécriture les sources et assets requis, conserver la provenance ; documenter la structure et les commandes de démarrage/build. Comparer les 16 familles, 80 dossiers et interactions à l'édition 3 existante.
4. Déposer le livrable authentique dans une release ou un répertoire de distribution adapté, associé au commit importé, avec checksum et instructions de lancement. Vérifier le build local et son intégrité.
5. Une fois la migration vérifiée, implémenter le backlog ; publier seulement après tests et validation, sans casser le site historique.
