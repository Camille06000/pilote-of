# SEO, GEO et intention de recherche pour un organisme de formation

But : que chaque formation soit trouvée sur Google **et** citée par les assistants IA (ChatGPT, Claude, Grok, Perplexity, Gemini), sans jamais publier une information que l'audit Qualiopi contredirait.

## Règle d'or : une seule vérité
La page formation est à la fois une page de vente et une **preuve d'audit** (indicateurs 1, 2, 3). Tout chiffre, durée, prix, délai d'accès ou taux publié doit être identique sur le site, le programme PDF, la fiche EDOF, le devis et la convention. Jamais de taux inventé, jamais de « 98 % de réussite » sans base de calcul publiée (indicateur 2 révisé : la méthode de calcul est exigée).

## 1. Intentions de recherche
Classer chaque requête avant d'écrire. Une page = une intention dominante.

| Intention | Ce que la personne veut | Exemples | Page à produire |
|---|---|---|---|
| Informationnelle | Comprendre | « c'est quoi le CPF », « métier de X débouchés » | Guide, article, FAQ |
| Comparative | Choisir | « meilleure formation X », « formation X avis », « X ou Y » | Comparatif honnête, page « pour qui » |
| Transactionnelle | S'inscrire | « formation X CPF », « formation X prix », « inscription » | Page formation complète |
| Locale | Près de chez soi | « formation X Nice », « centre de formation Lyon » | Page ville + fiche Google Business |
| Navigationnelle | Vous trouver | nom de l'organisme, « [organisme] avis » | Accueil, page À propos, avis |
| Financement | Savoir qui paie | « formation X OPCO », « financement France Travail » | Page financement par dispositif |

Méthode : pour chaque formation du catalogue, lister 1 requête transactionnelle, 1 locale, 2 informationnelles, 1 financement. Vérifier le volume et la difficulté avec un outil de mots-clés ; sans outil, le dire et ne pas inventer de volume.

## 2. Page formation : le gabarit qui sert l'audit et le référencement
Ordre conseillé (réponse d'abord) :
1. **Titre** : intitulé + modalité + ville ou « à distance » + financement possible.
2. **Résumé en 3 lignes** : pour qui, ce qu'on sait faire à la fin, durée et prix.
3. **Objectifs opérationnels et évaluables** (ind. 5).
4. **Public et prérequis** (ind. 1).
5. **Programme détaillé** (ind. 6).
6. **Modalités pédagogiques et d'évaluation** (ind. 1, 11).
7. **Durée, dates, délais d'accès** (ind. 1).
8. **Tarif et modes de financement** (ind. 1 révisé).
9. **Accessibilité handicap + contact du référent** (ind. 1, 26).
10. **Résultats : taux, période, effectif, méthode de calcul** (ind. 2). Pas de données ? Écrire « première session : résultats publiés à l'issue ».
11. **Certification visée** le cas échéant : code RNCP/RS, certificateur, blocs, équivalences, passerelles, débouchés (ind. 3).
12. **Formateur** : nom, expérience vérifiable (ind. 21).
13. **FAQ** : 5 à 8 vraies questions de candidats.
14. **Date de mise à jour** visible.

## 3. GEO — être cité par les IA
- **Réponse directe en tête de section** : une phrase qui répond, puis le détail.
- **Faits datés et sourcés** : « mis à jour le … », lien vers France compétences, Légifrance, l'OPCO.
- **Entité claire** : même nom, adresse, SIRET, NDA partout (site, Google Business, annuaires, LinkedIn). Page « À propos » avec dirigeants, certifications, numéro de certificat Qualiopi.
- **Données structurées** (schema.org, JSON-LD) : `EducationalOrganization` sur l'accueil ; `Course` + `CourseInstance` (dates, modalité, prix, lieu) sur chaque formation ; `FAQPage` ; `Person` pour les formateurs ; `BreadcrumbList`.
- **Fichier `llms.txt`** à la racine : présentation courte, liste des formations avec lien, page financement, contact.
- **Ne pas bloquer** les robots des IA dans `robots.txt` si l'on veut être cité.
- **Présence hors site** : annuaires que les IA lisent (Mon Compte Formation, Carif-Oref, France Travail, Google Business, annuaire des entreprises), avis vérifiables, mentions dans la presse locale ou de branche.
- **Contenu que personne d'autre n'a** : vos résultats réels, vos études de cas, vos chiffres de financement réels.

## 4. Interdits (droit et financeurs)
- **Démarchage CPF interdit** (loi n° 2022-1587) : pas de prospection par appel, SMS, courriel ou réseaux sociaux pour le CPF. Le référencement naturel et la publicité informative restent possibles ; vérifier les règles EDOF en vigueur avant toute campagne.
- Pas de promesse d'emploi, de « gratuit » trompeur, de « formation offerte ». Dire « finançable jusqu'à 100 % selon votre situation ».
- Logo Qualiopi : respecter la charte d'usage et mentionner la catégorie d'action certifiée.
- Pas de faux avis, pas d'avis rémunérés non signalés.

## 5. Livrables que l'assistant doit savoir produire
- Carte des intentions par formation (tableau).
- Page formation rédigée selon le gabarit, avec les champs `[À COMPLÉTER]` pour toute donnée absente.
- JSON-LD `Course` et `FAQPage` prêts à coller.
- Fichier `llms.txt`.
- Check-list « cohérence site ↔ EDOF ↔ programme ↔ convention ».
- Plan éditorial de 12 semaines (1 guide informationnel + 1 page financement + 1 page locale par mois).

## 6. Mesure
Suivre par page : impressions et clics (Search Console), demandes de devis, inscriptions. Pour le GEO : poser chaque mois les 10 mêmes questions à trois assistants et noter si l'organisme est cité, avec quelle source.
