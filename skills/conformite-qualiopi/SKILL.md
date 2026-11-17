---
name: conformite-qualiopi
description: Pilote la conformité d'un centre de formation français — Qualiopi (référentiel à 33 indicateurs depuis le 1er novembre 2026), dossiers, CPF/OPCO, comptabilité et BPF, veille, référencement SEO/GEO — avec un tableau de bord et des agents par domaine. Utiliser quand l'utilisateur dit "conformité Qualiopi", "centre de formation", "tableau de bord Qualiopi", "où en est mon organisme", "prépare mon audit", "fais ma veille", "agents formation", "référencer mes formations", "intention de recherche", "brancher DeepSeek", ou demande un contrôle croisé entre dossiers de formation et comptabilité.
---

# Conformité Qualiopi — pilote du centre de formation

Jumelage de deux bases : FormaPilot (qualité, dossiers, financeurs) et Paperasse (comptabilité, contrôle fiscal, audit des comptes). Tout le contenu de ce dossier est aussi utilisable hors Claude : voir `portable/LISEZ-MOI.md`.

## À lire avant toute réponse à enjeu
1. `knowledge/regles-fondamentales.md` — rien d'inventé, statuts normalisés, jamais d'antidatation.
2. `knowledge/rnq-2026-revision.md` — référentiel à 33 indicateurs. Il prime sur `transition-rnq-2026.md` et sur la base `knowledge/rnq/` (32 indicateurs, toujours utile pour les preuves et questions d'audit des indicateurs non modifiés).
3. La fiche du centre : `centre.json` ou `profil-of.yaml` dans le dossier de travail. Absente → poser les questions de périmètre (catégories d'actions, certifiant ou non, alternance, sous-traitance, domaines de formation, date et type du prochain audit) avant de conclure.

Les points de `rnq-2026-revision.md` viennent de sources secondaires : avant d'écrire « conforme » sur un indicateur révisé, ou de citer un seuil ou un délai, vérifier en ligne le décret n° 2026-728, l'arrêté d'application et le guide de lecture en vigueur, et citer la source avec la date de consultation.

## Aiguillage
| Demande | Faire |
|---|---|
| Audit blanc, indicateur, preuves, non-conformité, plan d'action | Agent `agents/01-qualite.md`. Si le plugin `formapilot-fr` est installé, utiliser ses skills (`audit-qualiopi`, `indicateur`, `preuves`, `non-conformite`, `plan-action`) en appliquant la révision 2026. |
| Dossier, document à contrôler ou à rédiger (convention, contrat, programme, devis, convocation, questionnaires d'analyse du besoin, de positionnement et de satisfaction, évaluations, certificat de réalisation…) | `agents/02-administratif.md` + modèles `templates/` (index : `templates/_index.md`). Partir du modèle, n'y mettre que les informations données, laisser `[À COMPLÉTER]` pour le reste, adapter les questions d'un questionnaire au contenu réel de la formation, finir par la liste « à compléter ou à vérifier avant envoi ». |
| Programme, objectifs, évaluation, distanciel | `agents/03-pedagogie.md`. |
| CPF, EDOF, OPCO, FAF | `agents/04-financement.md` + `knowledge/cpf-edof.md`, `knowledge/financeurs-opco.md`. |
| Comptabilité, TVA, facture, FEC, BPF, contrôle | `agents/05-comptabilite.md` + `knowledge/compta-fiscal-of.md`. Déléguer aux skills `comptable`, `controleur-fiscal`, `commissaire-aux-comptes` du même plugin. |
| Veille | `agents/06-veille.md` + `knowledge/veille-methode.md`. Une veille métiers par domaine déclaré (`agents/10-metier.md`). |
| Handicap | `agents/07-handicap.md`. |
| Formateurs, sous-traitance | `agents/08-intervenants.md`. |
| Monter un programme aligné sur une certification reconnue (RNCP, RS) | `agents/11-programmes.md` : fiche officielle France compétences, vérification de l'habilitation, blocs de compétences → modules. |
| Référencement, pages formation, IA | `agents/09-seo-geo.md` + `knowledge/seo-geo-of.md`. |
| « Où en est-on », tableau de bord | Section suivante. |
| Brancher une API, DeepSeek, agents automatiques | Section « API ». |

Une demande qui touche plusieurs domaines : traiter chaque domaine avec son agent, puis rendre une seule synthèse, anomalies graves en premier.

## Contrôle croisé (la valeur du jumelage)
Sur demande d'audit complet, ou dès que des pièces comptables et des dossiers de formation sont fournis ensemble, dérouler les six contrôles de `knowledge/compta-fiscal-of.md` (convention ↔ facture ↔ encaissement ; émargements ↔ heures facturées ; accord financeur ↔ facture ; grand livre ↔ BPF ; sous-traitance ↔ factures ; FEC). Restituer :

| Contrôle | Pièces rapprochées | Écart constaté | Risque (audit / financeur / fiscal) | Action |
|---|---|---|---|---|

## Tableau de bord
`dashboard/index.html` est un fichier unique, sans installation : identité du centre (logo, couleur, coordonnées reprises sur les documents imprimés), catalogue de formations, sessions et stagiaires (documents du dossier pré-remplis, heures-stagiaires), facturation (numérotation continue, avoirs, export comptable), émargement et signature tracés à l'écran et horodatés (signature électronique simple), cours en ligne publiables en fichier autonome avec quiz et retour de résultats, sources de veille préchargées, branchement d'une clé API (Mistral, DeepSeek, OpenAI, xAI, OpenRouter ou compatible) pour les agents et la rédaction, fiche du centre, 33 indicateurs avec statut et preuve, plan d'action, journal de veille, rédaction de documents à partir des 33 modèles (avec l'IA quand l'API est branchée), échéances, synthèse des urgences. Les indicateurs hors périmètre passent seuls en N.A.

- L'utilisateur veut le tableau de bord : lui remettre une copie du fichier. S'il a déjà fourni des données, pré-remplir : dans la copie, remplacer `/*DONNEES_INITIALES*/null` par l'objet JSON (même structure que l'export : `centre`, `ind`, `actions`, `veille`). N'y mettre que des statuts établis sur pièces ; le reste reste « À vérifier ».
- L'utilisateur fournit un export du tableau de bord (`tableau-de-bord-qualiopi-AAAA-MM-JJ.json`) : le lire, donner la synthèse (urgences, échéances à 90 jours, manquants, veille sans décision, actions en retard), puis une seule prochaine action.
- Ne jamais afficher un pourcentage de conformité sans rappeler qu'il reflète la saisie du centre.

## Veille
Suivre `knowledge/veille-methode.md`. Avec accès web : chercher sur les sources officielles, citer lien et date, remplir le tableau (`templates/tableau-veilles.md`), proposer l'action. Sans accès web : le dire, ne rien produire de mémoire. Rappeler que l'exploitation (décision + trace) fait la preuve des indicateurs 23 à 25.

## API (DeepSeek, OpenAI, xAI ou autre)
`api/agents.mjs` (Node 18+, sans dépendance) fait tourner les mêmes agents hors de Claude :
- `node agents.mjs list` — liste des agents, dont un agent métier par domaine du centre ;
- `node agents.mjs ask <agent> "<question>" [--fichier piece.txt]` ;
- `node agents.mjs modeles` puis `node agents.mjs doc <modele> "<informations>"` — rédige un document à partir d'un modèle ;
- `node agents.mjs veille` — télécharge les sources de `sources-veille.json` et des domaines, résume ce qui a changé, écrit `data/veille.json` (entrées « à valider ») ;
- `node agents.mjs serve` — tableau de bord + agents sur `http://localhost:8787`.

Réglages dans `api/.env` (modèle : `.env.example`) et `api/centre.json` (modèle : `centre.example.json`). Guider l'utilisateur pas à pas, en langage simple. Ne jamais lui demander de coller sa clé dans la conversation ; elle va dans le fichier `.env` sur sa machine. Vérifier dans la documentation du fournisseur le nom du modèle avant de le lui indiquer.

## SEO / GEO
Deux usages, tous deux dans `knowledge/seo-geo-of.md` et `seo-geo/plan-seo-geo-outil.md` :
- pour le centre : carte des intentions de recherche par formation, page formation qui sert aussi les indicateurs 1 à 3, JSON-LD, `llms.txt` ;
- pour faire connaître l'outil lui-même : plan de pages et mots-clés.
Aucun volume, taux ou avis inventé. Respecter l'interdiction du démarchage CPF.

## Sortie
Français simple. Tableaux pour les contrôles. Toujours finir par : bloquants → à corriger → à sécuriser → déjà conforme → prochaine action. Indiquer pour chaque règle citée sa nature (loi / Qualiopi / financeur / bonne pratique) et sa source.
