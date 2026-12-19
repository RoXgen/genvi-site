# À valider : pages légales de genvi.fr (D-076)

Mis à jour le 19/12/2026. Rien ici n'est VALIDÉ par Roméo : tout est PROPOSÉ, sauf ce qui était déjà en ligne.
Ce fichier n'est pas publié sur genvi.fr (exclu par `_config.yml`), mais le dépôt GitHub est **public** : il y est lisible.

## 1. Ce qui manque

| # | Information | Où la compléter | Urgence |
| --- | --- | --- | --- |
| 1 | **Médiateur de la consommation** (nom, adresse, site) | `conditions-de-vente.html` article 16 (commentaire HTML) et `mentions-legales.html` (commentaire HTML) | **Haute** |
| 2 | **N° de TVA intracommunautaire** de RGEN RESTAURATION | `mentions-legales.html`, rubrique Éditeur (commentaire HTML) | Haute |
| 3 | Téléphone de l'hébergeur (GitHub) | `mentions-legales.html`, rubrique Hébergement (commentaire HTML) | Moyenne |
| 4 | Vérification sur le Kbis : capital 5 000 €, siège 173 rue de Courcelles 75017 Paris, RCS Paris 106 819 014 | `mentions-legales.html` | Moyenne |

Détails :

1. **Médiateur** : l'obligation s'applique **déjà** au restaurant, qui vend à des particuliers au comptoir (articles L. 612-1 et L. 616-1 du code de la consommation ; amende administrative jusqu'à 15 000 € pour une société, article L. 641-1). Le restaurant ne peut pas cesser de vendre : il faut adhérer à un médiateur au plus vite (liste officielle des médiateurs référencés : site de la CECMC, economie.gouv.fr/mediation-conso). Règle D-076 : les CGV restent cachées tant que le médiateur n'est pas désigné, et rien ne doit être vendu en ligne aux particuliers par une nouvelle voie avant.
2. **TVA** : rien n'est affiché (on n'invente pas). Si la société est assujettie, son numéro figure sur l'avis d'attribution des impôts ou sur l'espace professionnel impots.gouv.fr. Calcul théorique à partir du SIREN (formule officielle FR + clé + SIREN) : `FR94 106819014`, **à confirmer** avant de l'afficher. Si la société est en franchise en base : écrire « TVA non applicable, article 293 B du CGI ».
3. **Téléphone de GitHub** : la loi (article 6 de la LCEN) demande le téléphone de l'hébergeur. GitHub n'en publie aucun : ses conditions disent qu'il n'offre pas d'assistance téléphonique. J'ai mis le site et la page de contact (support.github.com). À faire valider par l'avocat.
4. **Kbis** : le numéro a un format valide (clé de contrôle correcte), mais le registre n'a pas pu être consulté depuis cette session (site de l'annuaire des entreprises bloqué). Si l'établissement de Fabrègues a une immatriculation secondaire au RCS de Montpellier, on peut l'ajouter.

## 2. Choix faits (option recommandée prise, sans question)

- **CGU** (`conditions-generales.html`, version 1.0 du 19/12/2026) : publiées et liées en bas de chaque page publique.
- **CGV du restaurant** (`conditions-de-vente.html`, version 1.0) : écrites mais **cachées** (noindex, aucun lien, absentes du sitemap) jusqu'à la désignation du médiateur.
- **Confidentialité** : pas de page séparée. La rubrique « Données personnelles » des mentions légales (texte **inchangé**) sert de texte de confidentialité ; le lien « Confidentialité » du pied de page y mène (`mentions-legales.html#donnees-personnelles`).
- **Pas de case « J'accepte » sur genvi.fr** : le site n'a ni compte ni paiement. L'acceptation et l'enregistrement de la version se font dans les services qui vendent ou créent un compte : commande en ligne RestoGen et fidelite.genvi.fr (à vérifier dans RestoGen).
- **Directeur de la publication** : gardé tel quel (« Le représentant légal de RGEN RESTAURATION. »).
- **Location-gérance** : mention ajoutée aux mentions légales, dans les CGU et les CGV (article R. 123-237 du code de commerce).
- **Plateforme européenne de règlement en ligne des litiges (RLL)** : non citée, elle a été supprimée en 2025.
- **Tribunal pour un client professionnel** : ressort du siège social (Paris). Pour un consommateur : aucun tribunal imposé.
- **Pied de page de l'accueil** : « Allergènes : liste disponible au restaurant, au comptoir. »
- **Outils** : tests (`npm test`), contrôle HTML (`npm run lint`), et `_config.yml` qui empêche GitHub Pages de publier `docs/`, `tests/` et les fichiers npm.

### Règles de fonctionnement PROPOSÉES dans les CGV (à confirmer par Roméo avant publication)

- Annulation gratuite d'une commande à l'avance par téléphone avant le début de la préparation.
- Commande non retirée : conservée 30 minutes après l'heure prévue ; le prix reste dû ; après des non-retraits répétés, paiement d'avance au comptoir ou refus des commandes à l'avance.
- Retrait à la voiture : sur le parking du restaurant.
- Offres et promotions non cumulables, sauf mention contraire.
- Moyens de paiement : « affichés au comptoir » (liste non connue ici).
- Avertissement créatine et collagène : déconseillés aux moins de 18 ans et aux femmes enceintes ou allaitantes.

## 3. À faire relire par un avocat, en priorité

1. **CGV article 7** (commande non retirée, prix dû) et **article 13** (limites de responsabilité, allergènes) : vérifier qu'aucune ne tombe dans les listes noire ou grise (articles R. 212-1 et R. 212-2 du code de la consommation).
2. **Directeur de la publication non nommé** : l'article 6 de la LCEN demande un nom ; le défaut de mentions est pénalement sanctionné. Décider qui est nommé (jamais le nom personnel de Roméo sur une page publique, règle commune).
3. **Mention de locataire-gérant** : formulation, et présence aussi sur les factures, tickets, cartes, affiches, page de commande RestoGen et fiche Uber Eats.
4. **CGV article 10** : exceptions au droit de rétractation (article L. 221-28, 4° et 12°) pour les commandes à l'avance.
5. **Erreur de prix manifeste** (CGU article 5, CGV article 5) et **clause attributive de juridiction** entre professionnels (CGU article 15, CGV article 17).
6. **Créatine dans les smoothies** : statut réglementaire de l'ajout de créatine ou de collagène à une boisson vendue au public (DGCCRF), et avertissement suffisant.
7. **Confidentialité** (texte non modifié, signalé seulement) : `assets/js/main.js` garde une marque « intro vue » dans le stockage de session du navigateur (`sessionStorage`), sans donnée personnelle et effacée à la fermeture. Ce n'est pas un cookie, mais la CNIL parle de « traceurs » au sens large : probablement exempté de consentement ; à confirmer si le texte « aucun cookie » doit être précisé.

## 4. Pour publier les CGV, une fois le médiateur désigné

1. Compléter le médiateur dans `conditions-de-vente.html` (article 16) et dans `mentions-legales.html`.
2. Faire valider par Roméo les règles PROPOSÉES ci-dessus.
3. Retirer la balise `noindex, nofollow` et le commentaire « Page non publiée » des CGV.
4. Ajouter un lien « Conditions de vente » dans le pied de page (accueil et pages légales), dans l'article 6 des CGU et dans les mentions légales.
5. Adapter le test « CGV : cachées » dans `tests/legal.test.mjs`, puis `npm test` et `npm run lint`.
