# Plan SEO / GEO pour faire connaître Pilote OF

Données : Ubersuggest, Google France, relevées les 15 et 17 novembre 2026. Volume = recherches par mois (arrondi par l'outil). Difficulté de 0 à 100 (plus c'est bas, plus c'est accessible). L'intention est attribuée par lecture de la requête.

## 1. Ce que le marché cherche vraiment

### Les grandes requêtes (notoriété — difficiles, à viser sur la durée)
| Requête | Volume | Difficulté | Coût par clic |
|---|---|---|---|
| qualiopi | 22 200 | 50 | ≈ 2,10 € |
| certifications qualiopi | 5 400 | 35 | ≈ 2,70 € |
| certification qualiopi | 3 600 | 36 | ≈ 7,30 € |
| qualiopi c'est quoi | 1 900 | 23 | ≈ 0,50 € |
| référentiel qualiopi | 1 300 | 34 | ≈ 1,80 € |

### Les meilleures occasions (volume correct, peu de concurrence)
| Requête | Volume | Difficulté | Intention | Page à créer |
|---|---|---|---|---|
| bilan pédagogique et financier | 1 000 | 19 | Informationnelle | Guide BPF + « préparez-le avec Pilote OF » |
| bilan pédagogique et financier 2026 | 720 | 11 | Informationnelle, saisonnière | Page BPF 2026 : dates, étapes, erreurs |
| portage qualiopi | 590 | 9 | Informationnelle | « Portage Qualiopi : ce qui est permis, ce qui ne l'est pas » |
| audit qualiopi | 480 | 13 | Informationnelle → commerciale | Guide pilier de l'audit |
| critères qualiopi | 390 | 14 | Informationnelle | « Les 7 critères expliqués » |
| qualiopi v10 | 320 | 9 | Informationnelle | « Guide de lecture V10 : ce qui change » |
| référentiel qualiopi v10 pdf | 210 | 12 | Téléchargement | Check-list PDF des 33 indicateurs |
| logiciel organisme de formation | 260 | 13 | Transactionnelle (≈ 26,60 € le clic) | Page produit |
| kit qualiopi gratuit | 140 | 6 | Téléchargement | Kit de modèles gratuits (voir § 3) |
| exemple dossier qualiopi | 140 | 9 | Informationnelle | Exemple de dossier commenté |
| document qualiopi | 110 | 13 | Informationnelle | Liste des documents par indicateur |
| veille qualiopi | 90 | 7 | Informationnelle | « Veille Qualiopi : la méthode qui fait preuve » |

### Les requêtes qui montrent une douleur précise
| Requête | Volume | Difficulté | Fonction de Pilote OF qui y répond |
|---|---|---|---|
| sous traitant qualiopi | 320 | 34 | Agent Formateurs et sous-traitance (indicateur 27) |
| contrat de sous traitance formation qualiopi | 110 | 32 | Modèle de contrat + rédaction assistée |
| audit de surveillance qualiopi | 210 | 22 | Audit blanc |
| programme de formation qualiopi | 90 | 22 | Rédaction assistée du programme |
| référent handicap qualiopi / qualiopi handicap | 30 + 30 | 21-22 | Agent Handicap |
| non conformité qualiopi | 30 | 14 | Traitement des non-conformités |
| indicateur 1, 2, 4, 5, 11, 12, 21, 23, 27 qualiopi | ≈ 30 chacune | 14-20 | Une page par indicateur |

### Un cas à part : « logo qualiopi »
1 900 recherches par mois (plus 720 pour « qualiopi logo », 320 pour « logo qualiopi actions de formation »), difficulté 22. Les centres cherchent où le télécharger et comment l'utiliser. Page à écrire : « Logo Qualiopi : qui peut l'utiliser, où le récupérer, les règles de la charte ». On y renvoie vers la source officielle sans héberger le logo : c'est une marque de l'État réservée aux organismes certifiés.

## 2. Lecture
- **Le BPF est la porte d'entrée la plus facile** : 1 720 recherches cumulées, difficulté 11 à 19, presque aucune publicité. La demande monte à l'approche de la date de dépôt : publier la page avant.
- **Le clic « logiciel » vaut cher** (≈ 19 à 27 €) pour peu de volume : une bonne position en naturel y est très rentable.
- **Les gens cherchent des modèles et des exemples** (kit gratuit, exemple de dossier, document, programme, contrat de sous-traitance) : c'est exactement ce que fait la rédaction assistée. Ces pages sont peu disputées (difficulté 6 à 13).
- **« 33 indicateurs » n'a pas encore de volume mesuré**, « 32 indicateurs qualiopi pdf » en a 210. Publier la page des 33 en répondant aussi à la recherche « 32 ».

## 3. Ordre de production
1. Guide BPF 2026 (avant la période de dépôt).
2. Guide pilier « Audit Qualiopi » + grille d'audit blanc (le tableau de bord en démonstration).
3. « Les 33 indicateurs » + check-list PDF + une page par indicateur.
4. Kit de modèles gratuits : convention, programme, questionnaires, contrat de sous-traitance — chaque modèle sur sa page, avec « faites-le remplir par l'IA ».
5. Page produit (« logiciel organisme de formation », « logiciel qualiopi »).
6. « Veille Qualiopi », « Portage Qualiopi », « Guide de lecture V10 », « Logo Qualiopi ».

## 4. GEO — être la source que les IA citent
- Réponse directe de deux phrases en tête de chaque page, datée (« à jour au … »).
- Sources primaires citées avec lien (Légifrance, ministère du Travail, France compétences).
- Données structurées : `Article` + `FAQPage` sur les guides, `SoftwareApplication` sur la page produit, `Organization` avec SIREN et dirigeant, `BreadcrumbList`.
- `llms.txt` à la racine.
- Auteur identifié, expérience vérifiable, chiffres réels uniquement.
- Test mensuel : dix questions fixes posées à ChatGPT, Claude, Grok et Perplexity ; noter si le site est cité.

## 5. À ne pas faire
- Promettre la réussite de l'audit.
- Publier un seuil ou un délai du référentiel 2026 sans l'avoir lu dans le texte officiel.
- Recopier le guide de lecture ; héberger ou redessiner le logo Qualiopi.
- Prospecter des titulaires de CPF.

## 6. Une vidéo par fonction
Chaque vidéo courte (dossier `docs/videos/`) répond à une famille de recherches : tableau de bord → « indicateurs qualiopi » ; agents → « logiciel organisme de formation » ; veille → « veille qualiopi » ; contrôle croisé → « bilan pédagogique et financier » ; SEO/GEO → référencement des formations ; documents → « kit qualiopi », « document qualiopi ».
