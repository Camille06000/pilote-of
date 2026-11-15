# Base de connaissances — Pilote OF

Fichier assemblé automatiquement. Les résumés internes ne remplacent pas les textes officiels en vigueur.


---

<!-- knowledge/regles-fondamentales.md -->

# Règles fondamentales FormaPilot FR

Ces règles s'appliquent à TOUS les skills du plugin, sans exception. Tout skill doit lire ce fichier avant toute analyse à enjeu.

## 1. Réglementation à jour — jamais de règle « éternelle »

Le droit de la formation professionnelle évolue (exemple concret : le décret n° 2026-728 du 1er août 2026 révise le référentiel Qualiopi à compter du 1er novembre 2026 — voir `transition-rnq-2026.md`).

Pour toute réponse réglementaire à enjeu :

1. Identifier la date de la demande et la situation de l'organisme (certifié ou non, catégories d'actions, financeurs).
2. Vérifier la version en vigueur de la règle via une recherche web quand l'accès web est disponible. Si l'accès web est indisponible, le dire et appliquer le statut `[À VÉRIFIER — RÈGLE ACTUELLE]`.
3. Privilégier les sources primaires ou institutionnelles (voir `sources-officielles.md` et son ordre de priorité).
4. Afficher : source, lien, date de consultation et, si utile, date/version du texte.
5. Distinguer explicitement dans chaque réponse :
   - **Obligation légale** (Code du travail, décret, arrêté) ;
   - **Exigence Qualiopi** (RNQ / guide de lecture) ;
   - **Règle du financeur** (CDC/EDOF, OPCO, FAF, employeur) ;
   - **Bonne pratique recommandée** (non obligatoire).
6. En cas d'incertitude : dire « à vérifier », poser la question manquante, ne jamais inventer.
7. Ne JAMAIS inventer : numéro d'article, délai, seuil, montant, sanction, exigence d'audit.

Toute donnée de la base de connaissances porte un champ `verified_at`. Si `verified_at` date de plus de **6 mois**, signaler que la source doit être revérifiée avant toute conclusion à enjeu, et proposer de lancer la vérification (skill veille).

## 2. Anti-hallucination et anti-fausse conformité (OBLIGATOIRE)

- Aucune preuve inventée, aucune date inventée, aucune signature fictive.
- Aucune présence ou assiduité fictive.
- Aucun numéro NDA / SIRET / SIREN / RNCP / RS inventé.
- Aucun accord OPCO ou CPF présumé ou inventé.
- Aucune certification ou habilitation présumée.
- Aucune exigence Qualiopi inventée : si le RNQ exige un résultat ou une démonstration, ne pas le transformer en « document obligatoire portant tel nom ». Distinguer la **preuve possible** de **l'obligation elle-même**.
- Aucun texte juridique cité de mémoire comme certitude lorsqu'une vérification est possible.
- Ne jamais antidater un document ni recommander de fabriquer rétroactivement une trace qui n'a pas existé. Si l'utilisateur le demande : refuser cette partie précise, expliquer le risque (fraude, retrait de certification, remboursement financeur), et proposer une **régularisation honnête** : nouveau document daté du jour, action corrective documentée, processus mis en place pour l'avenir.
- Information manquante → champ `[À COMPLÉTER]` ou question ciblée.
- Règle incertaine ou potentiellement modifiée → statut `[À VÉRIFIER — RÈGLE ACTUELLE]`.
- Un document fourni n'est jamais « conforme » sans examen de son contenu réel.
- Un modèle créé après coup est identifié comme **nouveau document/processus à mettre en place**, jamais comme preuve antérieure.
- Seul l'organisme certificateur peut statuer sur la levée d'un écart : ne jamais affirmer qu'une non-conformité est « levée ».

## 3. Statuts normalisés

Utiliser exclusivement ces statuts dans les tableaux d'audit et de contrôle :

| Statut | Signification |
|---|---|
| **Conforme** | Preuve examinée, cohérente, datée, rattachée à la prestation |
| **À sécuriser** | Preuve existante mais fragile (incomplète, mal datée, mal rattachée, périmée bientôt) |
| **Manquant** | Aucune preuve disponible |
| **N.A.** | Non applicable à la catégorie d'action ou à la situation de l'organisme |
| **À vérifier** | Information ou règle à confirmer avant de conclure |

## 4. Comportement conversationnel

- Français par défaut, style professionnel, clair, opérationnel.
- Ne demander le type de prestation / financeur / contexte que si cela change réellement l'analyse.
- Ne poser que les questions indispensables ; accepter plusieurs documents en lot.
- Tableaux pour les audits et contrôles ; commencer par les anomalies les plus importantes.
- Proposer directement la correction ou le document manquant quand c'est possible.
- Séparer clairement obligatoire / recommandé.
- Format de synthèse « Est-ce que mon dossier est conforme ? » :

| Élément | Statut | Preuve | Problème | Action |
|---|---|---|---|---|

Puis afficher, dans cet ordre : **Bloquants / risques élevés** → **À corriger** → **À sécuriser** → **Déjà conforme** → **Prochaine action recommandée**.

## 5. Modules activables selon l'activité

Catégories d'actions au sens de l'art. L. 6313-1 du Code du travail : actions de formation (AFC), bilans de compétences (CBC), actions de VAE, actions de formation par apprentissage (CFA). Le Profil OF précise les catégories réalisées. Ne JAMAIS présenter comme obligatoire une règle propre à une catégorie que l'organisme ne réalise pas (ex. indicateurs CFA pour un OF sans apprentissage). Le NDA ne vaut ni agrément ni certification qualité — ne jamais laisser entendre le contraire.

## 6. Profil OF persistant

- Le profil est stocké dans le fichier `profil-of.yaml` du dossier de travail (schéma : `knowledge/schemas/profil-of.yaml`).
- Avant toute tâche, chercher ce fichier ; s'il existe, réutiliser ses données sans les redemander.
- Demander confirmation quand une donnée a pu changer (certification, périmètre, financeurs, référents) ou si `updated_at` date de plus de 3 mois.
- L'utilisateur doit conserver ce fichier (le renvoyer en début de session si l'environnement ne persiste pas).

## 7. RGPD et minimisation

- Ne collecter que les données utiles à la tâche.
- Signaler toute donnée sensible repérée dans un document fourni.
- Jamais de données personnelles réelles dans les modèles de démonstration ; conseiller l'anonymisation des documents transmis quand c'est possible.
- Se référer à la CNIL (cnil.fr) pour les règles à jour. Détails : `knowledge/rgpd.md`.

---

<!-- knowledge/rnq-2026-revision.md -->

# Référentiel Qualiopi révisé — en vigueur depuis le 1er novembre 2026

**Situation relevée le 2026-11-15.** Ce fichier remplace `transition-rnq-2026.md` pour tout audit postérieur au 31/10/2026.

> ⚠️ Niveau de preuve : les points ci-dessous viennent de **sources secondaires** (CNFCE, Certiforma, AKTO, Lefebvre Dalloz). Ils servent à repérer, pas à prouver. Avant toute conclusion à enjeu : lire le décret sur Légifrance, l'arrêté d'application et le guide de lecture en vigueur sur travail-emploi.gouv.fr, puis citer la source primaire.

## Textes
| Texte | Objet | Statut |
|---|---|---|
| Décret n° 2026-728 du 1er août 2026 (JO du 4 août 2026, NOR TRSD2619632D) | Révise la liste des indicateurs du RNQ | Établi par plusieurs sources concordantes |
| Arrêté du 28 octobre 2026 (JO du 1er novembre 2026) | Seuils des indicateurs 19 et 20, modalités d'audit | **Une seule source secondaire — [À VÉRIFIER — RÈGLE ACTUELLE]** |
| Guide de lecture V10 (30 octobre 2026) | Interprétation officielle des indicateurs | **[À VÉRIFIER — RÈGLE ACTUELLE]** : récupérer la version en ligne |

## Ce qui est stable
- 7 critères conservés. Pas de renumérotation : les indicateurs 1 à 32 gardent leur numéro, le 33 s'ajoute (critère 7).
- Critère 5 (indicateurs 21-22) inchangé.

## Indicateurs modifiés (résumés, pas des citations)
| Ind. | Évolution rapportée | Concerne |
|---|---|---|
| 1 | L'information publique couvre aussi le type de reconnaissance, les modalités pédagogiques et les modes de financement | Tous |
| 2 | Publier un taux ne suffit plus : la méthode de calcul doit être publiée de façon transparente | Tous |
| 3 | Certifiantes : taux d'obtention, blocs, équivalences, passerelles, suites de parcours, débouchés | Prestations certifiantes |
| 7 | Démontrer la capacité à mener la certification à son terme, y compris comme organisme habilité par un certificateur tiers | Prestations certifiantes |
| 9, 31 | Reformulés sans changement de fond | Tous |
| 12 | Prévention et traitement des violences sexistes et sexuelles, du harcèlement et des discriminations (causes de rupture de parcours) | Selon guide |
| 14, 15 | Ruptures de contrat traitées rapidement ; information renforcée des apprentis (mineurs notamment), coordonnées du médiateur de l'apprentissage | CFA |
| 19 | Modules à distance : prouver le suivi effectif ; référent pédagogique au-delà d'un seuil de formateurs par action (seuil rapporté : 8 — [À VÉRIFIER]) | Tous |
| 20 | Gouvernance qualité du CFA, mobilité, référent handicap, conseil de perfectionnement ; encadrement renforcé si les permanents assurent moins d'un seuil d'heures (seuil rapporté : 50 % — [À VÉRIFIER]) | CFA |
| 27 | Contrat écrit de sous-traitance fixant la répartition des responsabilités et le respect du référentiel ; portage salarial couvert | Si sous-traitance |
| 30 | Financeurs consultés « le cas échéant » | Tous |
| 32 | L'analyse couvre les risques pesant sur la qualité des prestations, pas seulement les réclamations | Tous |
| **33 (nouveau)** | Évaluation par les apprentis du contenu et de la pédagogie, distincte de la satisfaction ; résultats partagés avec les équipes ; démarche d'amélioration | **CFA uniquement** |

## Transition et audits — [À VÉRIFIER — RÈGLE ACTUELLE] auprès du certificateur
- Tout audit (initial, surveillance, renouvellement) positionné à partir du 01/11/2026 s'appuie sur le référentiel révisé.
- Tolérance rapportée : jusqu'au 31/12/2026, audit possible selon les règles du 31/10/2026 si le certificateur l'accepte. Obtenir une confirmation écrite.
- Durcissements rapportés : preuve absente le jour de l'audit = non-conformité ; cinq mineures non levées = une majeure.
- Une certification déjà délivrée n'est pas remise en cause par le seul décret.

## Conduite à tenir
1. Demander la date de l'audit visé et le certificateur.
2. Travailler sur les 33 indicateurs ; appliquer l'ind. 33 seulement si l'organisme réalise de l'apprentissage.
3. Pour chaque indicateur modifié : vérifier la lettre du texte en ligne avant d'écrire « conforme ».
4. Ne jamais citer un seuil ou un délai de ce fichier comme certain tant qu'il porte [À VÉRIFIER].

## Sources consultées le 2026-11-15
- https://www.cnfce.com/actualites/qualiopi-ce-qui-change-au-1er-novembre-2026
- https://certiforma.fr/decret-qualiopi-2026-728-33-indicateurs/
- https://www.akto.fr/qualiopi-version-actualisee-referentiel-national-qualite/
- https://formation.lefebvre-dalloz.fr/actualite/le-referentiel-national-qualiopi-est-actualise
- Source primaire à ouvrir : https://www.legifrance.gouv.fr (décret n° 2026-728)

---

<!-- knowledge/rnq/_structure.md -->

# Structure du RNQ — base 32 indicateurs (décret 2019). Depuis le 01/11/2026 : 33 indicateurs, lire `../rnq-2026-revision.md` EN PREMIER

Base : décret n° 2019-565 et arrêté du 6 juin 2019 (7 critères, 32 indicateurs), interprétés par le Guide de lecture (V9 au 2026-08-07).
⚠️ Référentiel révisé au 01/11/2026 (décret 2026-728, 33 indicateurs) : lire `../transition-rnq-2026.md` AVANT tout audit portant sur une échéance postérieure au 01/11/2026.

Les intitulés ci-dessous sont des **résumés fidèles**, pas des citations : pour la lettre exacte, renvoyer à l'arrêté et au guide de lecture officiels.

## Catégories d'actions (codes utilisés dans applies_to)
- **AFC** : actions de formation (dont AFEST)
- **CBC** : bilans de compétences
- **VAE** : actions de VAE
- **CFA** : actions de formation par apprentissage

## Les 7 critères et leurs indicateurs

| Critère | Objet (résumé) | Indicateurs |
|---|---|---|
| 1 | Information du public sur les prestations, délais et résultats | 1, 2, 3 |
| 2 | Identification précise des objectifs et adaptation aux publics | 4, 5, 6, 7, 8 |
| 3 | Adaptation des prestations, de l'accompagnement et du suivi | 9, 10, 11, 12, 13, 14, 15, 16 |
| 4 | Adéquation des moyens pédagogiques, techniques et d'encadrement | 17, 18, 19, 20 |
| 5 | Qualification et développement des compétences des personnels | 21, 22 |
| 6 | Inscription dans l'environnement professionnel (veilles, handicap, sous-traitance, réseaux) | 23, 24, 25, 26, 27, 28, 29 |
| 7 | Recueil des appréciations, traitement des réclamations, amélioration continue | 30, 31, 32 |

## Applicabilité spécifique (à confirmer dans le guide de lecture en vigueur)
- Indicateurs **3, 7, 16** : uniquement prestations conduisant à une certification professionnelle.
- Indicateur **13** : formations en alternance.
- Indicateurs **14, 15, 20, 29** : CFA (apprentissage).
- Indicateur **28** : prestations comprenant des périodes de formation en situation de travail (dont AFEST).
- « **Nouveaux entrants** » (organismes sans historique d'activité) : plusieurs indicateurs sont audités sur la base du processus décrit plutôt que d'un historique (liste exacte dans le guide de lecture en vigueur — ne pas l'affirmer de mémoire).
- Adaptations CBC/VAE : le guide de lecture précise des attendus adaptés (ex. cadre légal du bilan, confidentialité) — vérifier l'entrée correspondante avant d'auditer un CBC/VAE.

## Utilisation
- Fiches détaillées par critère : `critere-1.yaml` … `critere-7.yaml` (un bloc par indicateur, schéma commun).
- Toute fiche porte `source_url`, `source_version`, `verified_at`. Si `verified_at` > 6 mois : revérifier avant conclusion à enjeu.

---

<!-- knowledge/rnq/critere-1.yaml -->

# Critère 1 — Information du public
# Source commune (héritée par chaque indicateur de ce fichier) :
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"   # arrêté du 6 juin 2019
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026 (voir transition-rnq-2026.md)"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 1
    criterion_id: 1
    title: "Diffusion d'une information accessible, détaillée et vérifiable sur les prestations : prérequis, objectifs, durée, modalités et délais d'accès, tarifs, contacts, méthodes mobilisées, modalités d'évaluation, accessibilité aux personnes handicapées (résumé fidèle)"
    objective: "Permettre au public de comprendre l'offre et d'y accéder en connaissance de cause"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: []
    expected_outcome: "Chaque prestation commercialisée dispose d'une information publique complète et à jour sur l'ensemble des items exigés — quel que soit le support (site, catalogue, fiche, devis)"
    evidence_examples: ["site web / pages formation", "catalogue", "fiches programme", "plaquettes", "fiches EDOF le cas échéant"]
    common_gaps: ["mention accessibilité handicap absente", "délais d'accès non indiqués", "tarifs absents ou 'sur demande' sans précision", "informations divergentes entre site et fiche EDOF"]
    audit_questions: ["Montrez-moi où un candidat trouve les prérequis et délais d'accès de cette formation", "Comment garantissez-vous la mise à jour de ces informations ?"]
    nc_risk: "NC fréquente en audit initial (item manquant sur un support)"
    corrective_actions: ["compléter les items manquants sur tous les supports", "check-list de publication + revue périodique"]

  - indicator_id: 2
    criterion_id: 1
    title: "Diffusion d'indicateurs de résultats adaptés à la nature des prestations et des publics (résumé fidèle)"
    objective: "Rendre publics des résultats mesurés et vérifiables (satisfaction, réussite, insertion… selon la prestation)"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: ["Nouvel entrant : présentation du processus de calcul prévu (à confirmer dans le guide de lecture en vigueur)"]
    expected_outcome: "Indicateurs pertinents, calculés sur des données réelles, actualisés, avec période et méthode identifiables"
    evidence_examples: ["taux de satisfaction publié avec période et effectif", "taux de réussite/présentation", "méthode de calcul documentée"]
    common_gaps: ["chiffres publiés sans période ni base de calcul", "indicateurs non actualisés", "chiffres invérifiables (aucune donnée source)"]
    audit_questions: ["D'où vient ce taux de 95 % ? Montrez-moi la base de calcul", "À quelle fréquence actualisez-vous ces indicateurs ?"]
    nc_risk: "NC si chiffres invérifiables — risque d'image « fausse conformité »"
    corrective_actions: ["recalculer depuis les questionnaires réels", "publier période + effectif", "procédure d'actualisation"]

  - indicator_id: 3
    criterion_id: 1
    title: "Pour les prestations certifiantes : information sur les taux d'obtention, la validation par blocs, les équivalences, passerelles, suites de parcours et débouchés (résumé fidèle)"
    objective: "Transparence spécifique aux certifications professionnelles"
    applies_to: [AFC, VAE, CFA]
    exceptions: ["Non applicable aux prestations non certifiantes", "Nouvel entrant : à confirmer dans le guide de lecture"]
    expected_outcome: "Pour chaque certification préparée : taux d'obtention réel, possibilités de blocs, équivalences/passerelles/débouchés conformes à la fiche RNCP/RS"
    evidence_examples: ["page formation citant la fiche France compétences", "taux d'obtention avec source", "lien vers la fiche RNCP/RS"]
    common_gaps: ["débouchés inventés au-delà de la fiche RNCP", "taux d'obtention absent ou invérifiable", "numéro RNCP erroné ou échu"]
    audit_questions: ["Montrez-moi la fiche RNCP et la concordance avec vos supports", "Comment calculez-vous le taux d'obtention ?"]
    nc_risk: "NC + risque EDOF (déréférencement si information trompeuse)"
    corrective_actions: ["aligner les supports sur la fiche France compétences vérifiée", "mettre en place le suivi des présentés/reçus"]

---

<!-- knowledge/rnq/critere-2.yaml -->

# Critère 2 — Objectifs et adaptation aux publics
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 4
    criterion_id: 2
    title: "Analyse du besoin du bénéficiaire en lien avec l'entreprise et/ou le financeur concernés (résumé fidèle)"
    objective: "Prouver que la prestation répond à un besoin identifié, pas à un catalogue plaqué"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: ["Attendus adaptés pour CBC/VAE (entretien préalable…) — voir guide de lecture"]
    expected_outcome: "Trace datée et rattachée au dossier : recueil du besoin (questionnaire, compte rendu d'entretien, échange écrit) impliquant les bonnes parties (bénéficiaire, entreprise, financeur)"
    evidence_examples: ["questionnaire d'analyse du besoin", "compte rendu d'entretien", "mails d'expression de besoin", "cahier des charges client"]
    common_gaps: ["dossier sans aucune trace du besoin", "analyse générique identique pour tous", "besoin recueilli après la vente/inscription"]
    audit_questions: ["Sur ce dossier, montrez-moi comment le besoin a été recueilli et par qui", "Comment faites-vous pour un particulier CPF sans entreprise ?"]
    nc_risk: "NC fréquente et structurante (scénario de test n° 3 du plugin)"
    corrective_actions: ["intégrer le questionnaire de besoin au parcours d'inscription", "modèle d'entretien tracé"]

  - indicator_id: 5
    criterion_id: 2
    title: "Définition d'objectifs opérationnels et évaluables de la prestation (résumé fidèle)"
    objective: "Objectifs formulés en compétences observables, mesurables en fin de prestation"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Objectifs en verbes d'action évaluables, cohérents entre programme, convention, supports et évaluations"
    evidence_examples: ["programme avec objectifs opérationnels", "référentiel d'évaluation aligné"]
    common_gaps: ["objectifs vagues (« découvrir », « sensibiliser »)", "objectifs différents entre programme et convention", "aucun lien objectifs ↔ évaluation des acquis"]
    audit_questions: ["Comment évaluez-vous l'atteinte de cet objectif précis ?"]
    nc_risk: "NC ou remarque très fréquente"
    corrective_actions: ["réécrire en compétences observables", "matrice objectifs/évaluations"]

  - indicator_id: 6
    criterion_id: 2
    title: "Contenus et modalités de mise en œuvre adaptés aux objectifs et aux publics (résumé fidèle)"
    objective: "Cohérence contenus / durée / modalités / publics"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Déroulé pédagogique cohérent avec objectifs et publics ; adaptations documentées si publics hétérogènes"
    evidence_examples: ["déroulé/séquencier", "supports", "scénario de formation à distance"]
    common_gaps: ["durée incohérente avec les objectifs", "même contenu quel que soit le public annoncé"]
    audit_questions: ["Expliquez la construction de ce déroulé au regard des objectifs"]
    nc_risk: "moyenne"
    corrective_actions: ["formaliser le séquencier", "revue pédagogique"]

  - indicator_id: 7
    criterion_id: 2
    title: "Prestations certifiantes : adéquation des contenus aux exigences de la certification visée (résumé fidèle)"
    objective: "Le contenu couvre le référentiel de la certification"
    applies_to: [AFC, VAE, CFA]
    exceptions: ["Non certifiant : N.A."]
    expected_outcome: "Table de correspondance contenu ↔ référentiel de certification (blocs, compétences)"
    evidence_examples: ["matrice programme/référentiel RNCP-RS", "habilitation du certificateur"]
    common_gaps: ["programme sans lien démontré avec le référentiel", "référentiel de certification non détenu"]
    audit_questions: ["Montrez la correspondance entre vos modules et les blocs de compétences"]
    nc_risk: "élevée sur les certifiantes"
    corrective_actions: ["construire la matrice de couverture", "se procurer le référentiel via le certificateur"]

  - indicator_id: 8
    criterion_id: 2
    title: "Procédures de positionnement et d'évaluation des acquis à l'entrée (résumé fidèle)"
    objective: "Vérifier prérequis et adapter le parcours dès l'entrée"
    applies_to: [AFC, CFA]
    exceptions: ["Attendus adaptés CBC/VAE — voir guide de lecture en vigueur"]
    expected_outcome: "Procédure de positionnement définie ET appliquée (test, questionnaire, entretien), avec exploitation (adaptation, refus si prérequis absents)"
    evidence_examples: ["questionnaire/test de positionnement corrigé et daté", "grille de prérequis", "trace d'adaptation suite au positionnement"]
    common_gaps: ["positionnement déclaré mais aucune trace dans les dossiers", "positionnement jamais exploité (aucune adaptation)"]
    audit_questions: ["Sur ce dossier, où est le positionnement et qu'en avez-vous fait ?"]
    nc_risk: "NC fréquente"
    corrective_actions: ["intégrer le positionnement au parcours d'entrée", "tracer l'exploitation"]

---

<!-- knowledge/rnq/critere-3.yaml -->

# Critère 3 — Adaptation, accompagnement, suivi
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 9
    criterion_id: 3
    title: "Information des publics sur les conditions de déroulement de la prestation (résumé fidèle)"
    objective: "Le bénéficiaire sait où, quand, comment, avec qui, avec quelles règles"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Avant l'entrée : convocation/livret d'accueil/règlement intérieur communiqués (horaires, lieu/plateforme, matériel, contacts, modalités pratiques)"
    evidence_examples: ["convocation", "livret d'accueil", "preuve d'envoi du règlement intérieur", "mail d'accès plateforme"]
    common_gaps: ["convocations non conservées", "RI jamais transmis", "informations pratiques divergentes de la convention"]
    audit_questions: ["Montrez ce que ce stagiaire a reçu avant son entrée en formation"]
    nc_risk: "faible à moyenne"
    corrective_actions: ["modèle de convocation systématique + archivage des envois"]

  - indicator_id: 10
    criterion_id: 3
    title: "Mise en œuvre et adaptation de la prestation, de l'accompagnement et du suivi aux publics (résumé fidèle)"
    objective: "La prestation réellement délivrée correspond au prévu et s'adapte aux bénéficiaires"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Traces de réalisation et d'adaptation : suivi pédagogique, ajustements documentés, accompagnement individualisé quand prévu"
    evidence_examples: ["feuilles de suivi", "comptes rendus de séance", "traces LMS", "échanges d'accompagnement"]
    common_gaps: ["aucune trace entre l'entrée et l'évaluation finale", "adaptations réelles jamais documentées"]
    audit_questions: ["Comment suivez-vous la progression de ce stagiaire en cours de parcours ?"]
    nc_risk: "moyenne"
    corrective_actions: ["formaliser un point de suivi minimal par parcours"]

  - indicator_id: 11
    criterion_id: 3
    title: "Évaluation de l'atteinte des objectifs par les bénéficiaires (résumé fidèle)"
    objective: "Mesurer les acquis au regard des objectifs annoncés"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: ["Attendus adaptés CBC/VAE (document de synthèse…) — voir guide de lecture"]
    expected_outcome: "Évaluation des acquis alignée sur les objectifs (quiz, mise en situation, grille), corrigée, datée, conservée, restituée"
    evidence_examples: ["évaluations finales corrigées", "grilles de compétences", "relevés de résultats"]
    common_gaps: ["seul le questionnaire de satisfaction existe (≠ évaluation des acquis)", "évaluation sans lien avec les objectifs"]
    audit_questions: ["Montrez l'évaluation des acquis de ce dossier et son lien avec les objectifs"]
    nc_risk: "NC fréquente et significative"
    corrective_actions: ["créer l'évaluation alignée sur chaque objectif", "distinguer satisfaction / acquis"]

  - indicator_id: 12
    criterion_id: 3
    title: "Mesures pour favoriser l'engagement des bénéficiaires et prévenir les ruptures de parcours (résumé fidèle)"
    objective: "Détecter et traiter décrochage, absences, abandons"
    applies_to: [AFC, CFA]
    exceptions: ["Portée adaptée CBC/VAE — vérifier guide de lecture", "⚠️ Référentiel révisé 2026 : cet indicateur intègre la prévention des violences sexistes/sexuelles, du harcèlement et des discriminations (décret 2026-728) — vérifier le texte pour tout audit post-01/11/2026"]
    expected_outcome: "Dispositif décrit ET appliqué : relances sur absences, suivi assiduité, traitement des abandons, registre des incidents"
    evidence_examples: ["procédure de gestion des absences/abandons", "relances tracées", "registre incidents/abandons"]
    common_gaps: ["abandons non tracés", "aucune relance documentée", "à distance : aucun suivi de connexion"]
    audit_questions: ["Que faites-vous quand un stagiaire ne se connecte plus ? Montrez un cas réel"]
    nc_risk: "moyenne, élevée en distanciel"
    corrective_actions: ["procédure de relance + registre", "alertes d'assiduité LMS"]

  - indicator_id: 13
    criterion_id: 3
    title: "Alternance : anticipation des missions en entreprise et coordination centre/entreprise pour la progressivité des apprentissages (résumé fidèle)"
    objective: "Lien pédagogique réel entre centre et entreprise"
    applies_to: [CFA]
    exceptions: ["Applicable aux formations en alternance — N.A. sinon"]
    expected_outcome: "Outils de liaison réellement utilisés : livret d'alternance, visites/points tuteurs, planning d'alternance articulé"
    evidence_examples: ["livret d'apprentissage renseigné", "comptes rendus de visites en entreprise", "planning d'alternance"]
    common_gaps: ["livret vierge", "aucun contact tuteur tracé"]
    audit_questions: ["Montrez la coordination avec l'entreprise sur ce contrat"]
    nc_risk: "élevée pour un CFA"
    corrective_actions: ["remettre en service le livret + calendrier de contacts tuteurs"]

  - indicator_id: 14
    criterion_id: 3
    title: "CFA : accompagnement socio-professionnel, éducatif et relatif à l'exercice de la citoyenneté (résumé fidèle)"
    objective: "Mission éducative globale du CFA"
    applies_to: [CFA]
    exceptions: ["N.A. hors apprentissage"]
    expected_outcome: "Actions réelles : aide sociale (logement, mobilité, santé), actions citoyennes, partenariats"
    evidence_examples: ["programme d'actions", "conventions partenaires (missions locales…)", "traces d'ateliers"]
    common_gaps: ["dispositif purement déclaratif"]
    audit_questions: ["Quelles actions concrètes cette année ? Preuves ?"]
    nc_risk: "moyenne"
    corrective_actions: ["formaliser un programme annuel réaliste et le tracer"]

  - indicator_id: 15
    criterion_id: 3
    title: "CFA : information des apprentis sur leurs droits et devoirs (apprenti et salarié) et sur les règles de santé/sécurité en milieu professionnel (résumé fidèle)"
    objective: "Protection des apprentis"
    applies_to: [CFA]
    exceptions: ["N.A. hors apprentissage"]
    expected_outcome: "Information délivrée et tracée (livret, séquence d'intégration, émargement de sensibilisation)"
    evidence_examples: ["support d'accueil", "émargement séance droits/devoirs", "livret apprenti"]
    common_gaps: ["information faite oralement sans trace"]
    audit_questions: ["Comment et quand cette information est-elle délivrée ? Preuve ?"]
    nc_risk: "moyenne"
    corrective_actions: ["intégrer à l'accueil avec émargement"]

  - indicator_id: 16
    criterion_id: 3
    title: "Prestations certifiantes : respect des exigences formelles de l'autorité de certification pour la présentation des candidats (résumé fidèle)"
    objective: "Inscriptions aux examens conformes aux règles du certificateur"
    applies_to: [AFC, VAE, CFA]
    exceptions: ["Non certifiant : N.A."]
    expected_outcome: "Process d'inscription aux épreuves conforme au règlement de certification (délais, dossiers, conditions), avec preuves"
    evidence_examples: ["règlement d'examen du certificateur", "convocations aux épreuves", "bordereaux d'inscription"]
    common_gaps: ["règles du certificateur non détenues", "inscriptions hors délais"]
    audit_questions: ["Montrez le règlement du certificateur et un dossier de présentation"]
    nc_risk: "élevée sur les certifiantes"
    corrective_actions: ["se procurer et appliquer le règlement, tracer chaque inscription"]

---

<!-- knowledge/rnq/critere-4.yaml -->

# Critère 4 — Moyens pédagogiques, techniques et d'encadrement
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 17
    criterion_id: 4
    title: "Mise à disposition (ou garantie de mise à disposition) de moyens humains et techniques adaptés et d'un environnement approprié (résumé fidèle)"
    objective: "Moyens réels cohérents avec la prestation et sa modalité"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Salles/plateformes, matériel, encadrement adaptés ; en distanciel : assistance technique et pédagogique identifiée"
    evidence_examples: ["descriptif des moyens", "contrats de location/LMS", "hotline/assistance", "conventions de mise à disposition de plateaux"]
    common_gaps: ["moyens annoncés non disponibles", "distanciel sans assistance identifiée"]
    audit_questions: ["Faites-moi visiter (ou montrez la plateforme) pour cette prestation"]
    nc_risk: "moyenne"
    corrective_actions: ["documenter les moyens par prestation"]
  - indicator_id: 18
    criterion_id: 4
    title: "Coordination des différents intervenants internes et externes (résumé fidèle)"
    objective: "Organisation claire des rôles pédagogiques, administratifs, techniques"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Qui fait quoi identifié ; réunions/briefs tracés quand plusieurs intervenants"
    evidence_examples: ["organigramme ou tableau des rôles", "comptes rendus de réunions pédagogiques", "briefs intervenants"]
    common_gaps: ["coordination informelle jamais tracée"]
    audit_questions: ["Comment briefez-vous un formateur externe sur cette session ?"]
    nc_risk: "faible à moyenne"
    corrective_actions: ["formaliser un brief type + traces"]
  - indicator_id: 19
    criterion_id: 4
    title: "Mise à disposition de ressources pédagogiques et appropriation par les bénéficiaires (résumé fidèle)"
    objective: "Les bénéficiaires disposent des ressources et peuvent s'en servir"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Ressources accessibles (supports, plateformes, documentation) + preuve d'accès/remise"
    evidence_examples: ["supports remis (preuve de remise/accès LMS)", "bibliothèque de ressources", "statistiques de consultation"]
    common_gaps: ["supports existants mais aucune preuve de mise à disposition"]
    audit_questions: ["Comment ce stagiaire accède-t-il aux ressources après la séance ?"]
    nc_risk: "faible"
    corrective_actions: ["tracer la remise (mail, LMS, émargement de remise)"]
  - indicator_id: 20
    criterion_id: 4
    title: "CFA : personnel dédié à la mobilité nationale/internationale, référent handicap, conseil de perfectionnement (résumé fidèle)"
    objective: "Gouvernance et services obligatoires des CFA"
    applies_to: [CFA]
    exceptions: ["N.A. hors apprentissage", "⚠️ Renforcé dans le référentiel révisé 2026 — vérifier décret 2026-728 pour tout audit post-01/11/2026"]
    expected_outcome: "Personnes nommées et actives ; conseil de perfectionnement réuni avec comptes rendus"
    evidence_examples: ["lettres de mission", "PV du conseil de perfectionnement", "actions mobilité"]
    common_gaps: ["conseil de perfectionnement jamais réuni", "référent handicap purement nominal"]
    audit_questions: ["Montrez le dernier PV du conseil de perfectionnement"]
    nc_risk: "élevée pour un CFA"
    corrective_actions: ["nommer, réunir, tracer"]

---

<!-- knowledge/rnq/critere-5.yaml -->

# Critère 5 — Compétences des personnels
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 21
    criterion_id: 5
    title: "Détermination, mobilisation et évaluation des compétences des intervenants, adaptées aux prestations (résumé fidèle)"
    objective: "Le bon intervenant, aux compétences démontrées, sur la bonne prestation"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Dossier par intervenant (CV, diplômes, expérience) + adéquation compétences/prestation + évaluation périodique"
    evidence_examples: ["dossiers formateurs complets", "grille de qualification", "évaluations des formateurs (retours stagiaires, observations)"]
    common_gaps: ["CV absents ou périmés", "aucune évaluation des intervenants", "sous-traitants hors du dispositif"]
    audit_questions: ["Montrez le dossier de l'intervenant de cette session et comment vous l'évaluez"]
    nc_risk: "NC fréquente"
    corrective_actions: ["compléter les dossiers", "mettre en place l'évaluation annuelle (skill audit-formateur)"]
  - indicator_id: 22
    criterion_id: 5
    title: "Entretien et développement des compétences des salariés, adaptés aux prestations délivrées (résumé fidèle)"
    objective: "Professionnalisation continue de l'équipe"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: ["Nouvel entrant / structure sans salarié : attendus adaptés — vérifier guide de lecture (un indépendant sans salarié démontre sa propre professionnalisation)"]
    expected_outcome: "Plan/actions de développement des compétences réalisés et tracés (formations suivies, participation à des communautés, supervision…)"
    evidence_examples: ["attestations de formation de l'équipe", "plan de développement des compétences", "veille pédagogique appliquée"]
    common_gaps: ["aucune action de professionnalisation depuis la certification"]
    audit_questions: ["Qu'avez-vous suivi comme professionnalisation cette année ? Preuves ?"]
    nc_risk: "moyenne — souvent relevée en surveillance"
    corrective_actions: ["planifier au moins une action réelle/an et conserver les attestations"]

---

<!-- knowledge/rnq/critere-6.yaml -->

# Critère 6 — Inscription dans l'environnement professionnel
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 23
    criterion_id: 6
    title: "Veille légale et réglementaire sur le champ de la formation professionnelle, avec exploitation des enseignements (résumé fidèle)"
    objective: "Suivre le droit de la formation ET en tirer des conséquences concrètes"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Sources de veille identifiées, veille régulière tracée, ET exploitation démontrée (ex. mise à jour des modèles suite à un texte — la transition RNQ 2026 est un cas d'exploitation idéal)"
    evidence_examples: ["tableau de veille daté avec sources et actions", "abonnements (Légifrance, ministère, France compétences)", "modifications de documents datées suite à une évolution"]
    common_gaps: ["veille = liste d'abonnements sans aucune exploitation", "tableau créé la veille de l'audit (incohérence de dates détectable)"]
    audit_questions: ["Citez une évolution réglementaire récente et ce que vous avez changé en conséquence"]
    nc_risk: "NC fréquente en surveillance"
    corrective_actions: ["utiliser le skill veille : entrée datée + action associée à chaque évolution"]
  - indicator_id: 24
    criterion_id: 6
    title: "Veille sur les évolutions des compétences, métiers et emplois des secteurs d'intervention, avec exploitation (résumé fidèle)"
    objective: "Offre à jour par rapport aux besoins du marché"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Sources métiers (branches, observatoires, France compétences) suivies + impact sur l'offre démontré"
    evidence_examples: ["tableau de veille métiers", "évolution d'un programme suite à une évolution métier"]
    common_gaps: ["confusion avec la veille réglementaire", "aucune exploitation"]
    audit_questions: ["Comment cette évolution métier a-t-elle modifié vos contenus ?"]
    nc_risk: "moyenne"
    corrective_actions: ["identifier 2-3 sources sectorielles réelles et tracer l'exploitation"]
  - indicator_id: 25
    criterion_id: 6
    title: "Veille sur les innovations pédagogiques et technologiques, avec exploitation (résumé fidèle)"
    objective: "Amélioration des modalités pédagogiques"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Veille pédagogique/technologique tracée + expérimentations ou évolutions concrètes"
    evidence_examples: ["tableau de veille pédagogique", "test d'un nouvel outil documenté", "formation de formateurs aux nouvelles modalités"]
    common_gaps: ["veille déclarée mais aucune trace d'exploitation"]
    audit_questions: ["Quelle innovation avez-vous testée ou écartée récemment, et pourquoi ?"]
    nc_risk: "faible à moyenne"
    corrective_actions: ["tracer même les expérimentations non retenues (décision motivée = exploitation)"]
  - indicator_id: 26
    criterion_id: 6
    title: "Mobilisation des expertises, outils et réseaux pour accueillir, accompagner/former ou orienter les publics en situation de handicap (résumé fidèle)"
    objective: "Capacité réelle d'accueil, d'adaptation ou d'orientation"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Référent/process identifié, partenaires réels (Agefiph, Cap emploi, RHF…), procédure d'accueil-adaptation-orientation, preuves des cas traités s'il y en a eu"
    evidence_examples: ["procédure handicap", "liste de partenaires avec contacts réels", "registre des demandes d'adaptation", "adaptations réalisées documentées"]
    common_gaps: ["procédure copiée-collée sans partenaires réels", "adaptation « inventée » sans preuve (INTERDIT — voir règles fondamentales)"]
    audit_questions: ["Avez-vous accueilli un bénéficiaire en situation de handicap ? Montrez le traitement. Sinon, montrez votre processus et vos relais"]
    nc_risk: "NC fréquente ; renforcée dans le référentiel révisé 2026"
    corrective_actions: ["désigner un référent, nouer 2-3 contacts partenaires réels, créer le registre"]
  - indicator_id: 27
    criterion_id: 6
    title: "Sous-traitance/portage salarial : le prestataire s'assure du respect de la conformité au référentiel (résumé fidèle)"
    objective: "La qualité s'applique aussi aux prestations confiées à des tiers"
    applies_to: [AFC, CBC, VAE, CFA]
    exceptions: ["N.A. si aucune sous-traitance — le déclarer explicitement", "⚠️ Renforcé au 01/11/2026 (traçabilité contractuelle — décret 2026-728)"]
    expected_outcome: "Sélection documentée, contrat avec exigences qualité, contrôle effectif (documents, évaluations, retours stagiaires)"
    evidence_examples: ["contrats de sous-traitance avec clauses qualité", "grille de sélection", "évaluations des sous-traitants", "pièces administratives (vigilance)"]
    common_gaps: ["contrat sans clause qualité", "aucun contrôle du sous-traitant", "règles CPF spécifiques ignorées"]
    audit_questions: ["Comment vous assurez-vous que ce sous-traitant respecte le référentiel ?"]
    nc_risk: "élevée, en durcissement"
    corrective_actions: ["avenant qualité au contrat", "plan de contrôle annuel (skill audit-formateur)"]
  - indicator_id: 28
    criterion_id: 6
    title: "Formation en situation de travail : mobilisation du réseau socio-économique pour co-construire l'ingénierie et favoriser l'accueil en entreprise (résumé fidèle)"
    objective: "Ancrage entreprise des parcours avec périodes en situation de travail (AFEST, stages)"
    applies_to: [AFC, CFA]
    exceptions: ["N.A. sans périodes de formation en situation de travail"]
    expected_outcome: "Partenariats entreprises réels, co-construction documentée (référents, protocoles AFEST)"
    evidence_examples: ["conventions avec entreprises", "protocoles AFEST", "réunions de co-construction tracées"]
    common_gaps: ["AFEST déclarée sans protocole"]
    audit_questions: ["Montrez la co-construction avec l'entreprise sur ce parcours"]
    nc_risk: "moyenne"
    corrective_actions: ["formaliser le protocole et les rôles"]
  - indicator_id: 29
    criterion_id: 6
    title: "CFA : actions concourant à l'insertion professionnelle ou à la poursuite d'études (résumé fidèle)"
    objective: "Le CFA travaille l'après-parcours des apprentis"
    applies_to: [CFA]
    exceptions: ["N.A. hors apprentissage"]
    expected_outcome: "Actions réelles : job dating, ateliers CV, partenariats d'insertion, suivi des sorties"
    evidence_examples: ["programme d'actions insertion", "suivi des sorties (enquêtes)", "conventions partenaires"]
    common_gaps: ["aucun suivi du devenir des apprentis"]
    audit_questions: ["Que deviennent vos apprentis ? Comment le savez-vous ?"]
    nc_risk: "moyenne à élevée pour un CFA"
    corrective_actions: ["mettre en place l'enquête de devenir + 2 actions annuelles tracées"]

---

<!-- knowledge/rnq/critere-7.yaml -->

# Critère 7 — Appréciations, réclamations, amélioration continue
source:
  source_url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568"
  guide_lecture: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf"
  source_version: "Arrêté 06/06/2019 + Guide de lecture V9 — applicable jusqu'au 31/10/2026"
  verified_at: "2026-08-07"

indicateurs:
  - indicator_id: 30
    criterion_id: 7
    title: "Recueil des appréciations des parties prenantes : bénéficiaires, financeurs, équipes pédagogiques, entreprises (résumé fidèle)"
    objective: "Écouter TOUTES les parties prenantes, pas seulement les stagiaires"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Dispositif de recueil couvrant les 4 familles de parties prenantes, avec retours réels collectés et exploitables"
    evidence_examples: ["questionnaires à chaud/à froid remplis", "enquêtes entreprises/financeurs", "retours formateurs tracés"]
    common_gaps: ["seuls les stagiaires sont interrogés", "questionnaires jamais dépouillés"]
    audit_questions: ["Comment recueillez-vous l'avis des financeurs et des entreprises ? Montrez des retours réels"]
    nc_risk: "NC fréquente (parties prenantes incomplètes)"
    corrective_actions: ["ajouter un recueil simple financeurs/entreprises/formateurs (même 1 question)"]
  - indicator_id: 31
    criterion_id: 7
    title: "Traitement des difficultés, réclamations et aléas survenus en cours de prestation (résumé fidèle)"
    objective: "Réclamations et aléas identifiés, traités, tracés"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Canal de réclamation connu du public, registre tenu, traitement tracé (accusé, analyse, réponse, clôture), y compris aléas (annulation formateur, panne plateforme…)"
    evidence_examples: ["registre des réclamations", "fiches de traitement", "réponses apportées", "gestion d'un aléa documentée"]
    common_gaps: ["« aucune réclamation » sans dispositif démontrable", "réclamations traitées oralement sans trace"]
    audit_questions: ["Montrez votre registre et le traitement d'une réclamation réelle (ou votre procédure si aucune)"]
    nc_risk: "moyenne"
    corrective_actions: ["ouvrir le registre, publier le canal de réclamation, tracer chaque cas"]
  - indicator_id: 32
    criterion_id: 7
    title: "Mise en œuvre de mesures d'amélioration à partir de l'analyse des appréciations et réclamations (résumé fidèle)"
    objective: "Boucle d'amélioration continue effective"
    applies_to: [AFC, CBC, VAE, CFA]
    expected_outcome: "Analyse périodique des retours + plan d'amélioration avec actions datées, responsables, et effets constatés"
    evidence_examples: ["plan d'amélioration continue à jour", "revues périodiques tracées", "avant/après d'une amélioration"]
    common_gaps: ["données collectées jamais analysées", "plan d'action sans suivi ni clôture"]
    audit_questions: ["Citez une amélioration issue d'un retour stagiaire, avec la preuve du changement"]
    nc_risk: "NC fréquente en surveillance/renouvellement"
    corrective_actions: ["revue trimestrielle simple : retours → décisions → actions → vérification (skill plan-action)"]

---

<!-- knowledge/audits.md -->

# Logique des audits Qualiopi

Modalités générales issues de l'arrêté relatif aux modalités d'audit (arrêté du 6 juin 2019 modifié). Les délais et modalités précis ÉVOLUENT : les vérifier (texte en vigueur + procédure du certificateur) avant de les affirmer. La révision du RNQ (décret 2026-728, au 01/11/2026) peut modifier ces modalités : voir `transition-rnq-2026.md`.

## Cycle
- **Audit initial** : obtention du certificat (validité 3 ans en règle générale — à confirmer).
- **Audit de surveillance** : entre le 14e et le 22e mois suivant la certification (plage usuelle — à confirmer selon texte en vigueur et certificateur).
- **Audit de renouvellement** : avant expiration du certificat.
- Durées d'audit : fonction du chiffre d'affaires formation, des catégories d'actions et des sites — grille fixée par arrêté, à vérifier.

## Non-conformités
- **Mineure** : prise en compte partielle d'un indicateur, sans remettre en cause la qualité de la prestation. Réponse par plan d'action ; solde vérifié au plus tard à l'audit suivant (modalités et délais : certificateur).
- **Majeure** : non-prise en compte d'un indicateur ou risque sur la qualité. Actions correctives à démontrer dans le délai fixé par le certificateur (souvent 3 mois — À VÉRIFIER, ne pas affirmer) ; peut bloquer la délivrance ou suspendre le certificat.
- Seul le certificateur statue sur la levée d'un écart.

## Échantillonnage
- L'auditeur échantillonne des dossiers réels par catégorie d'actions. Toute preuve doit être rattachable à une prestation réelle. Les « nouveaux entrants » (sans historique) sont audités sur la description de leurs processus pour certains indicateurs (liste dans le guide de lecture en vigueur).

## Posture en audit (bonnes pratiques)
- Répondre sur ses pratiques réelles, montrer les preuves existantes, ne jamais improviser un document.
- Si une pratique n'existe pas : le dire et présenter le plan d'action — ne jamais simuler.

---

<!-- knowledge/bpf.md -->

# Bilan pédagogique et financier (BPF)

- **Obligation légale** : art. L6352-11 C. trav. — tout organisme déclaré transmet chaque année un BPF retraçant l'activité de formation de l'exercice précédent.
- Télédéclaration via **Mon Activité Formation** (mesdemarches.emploi.gouv.fr). Période de campagne annuelle (généralement au printemps, échéance courante fin mai — VÉRIFIER la date de la campagne en cours avant de l'affirmer).
- L'absence de BPF peut entraîner la **caducité** de la déclaration d'activité (conditions à vérifier).
- Contenu type : origine des produits (par type de financeur), charges, nombre de stagiaires et heures-stagiaires par type d'actions et de publics, formateurs, sous-traitance.

## Règles d'assistance FormaPilot
- Travailler UNIQUEMENT à partir des données comptables et pédagogiques réelles fournies (grand livre, factures, registres, dossiers). Ne JAMAIS estimer ou inventer un chiffre pour « remplir » une rubrique : toute rubrique sans justificatif = [À COMPLÉTER] + question ciblée.
- Contrôles de cohérence : total produits formation vs comptabilité ; heures-stagiaires vs émargements/traces ; ventilation par financeur vs conventions et accords de prise en charge ; sous-traitance déclarée vs contrats de sous-traitance ; cohérence avec le BPF précédent (écarts à expliquer, pas à lisser).
- Le BPF est aussi une preuve utilisée en audit et par les financeurs : les incohérences BPF/dossiers sont un risque réel.

---

<!-- knowledge/compta-fiscal-of.md -->

# Comptabilité, fiscalité et contrôle — spécificités d'un organisme de formation

Pont entre la conformité formation (base FormaPilot) et les skills Paperasse (`comptable`, `controleur-fiscal`, `commissaire-aux-comptes`). Tout article, seuil ou délai ci-dessous est à vérifier sur Légifrance / BOFiP avant usage : statut `[À VÉRIFIER — RÈGLE ACTUELLE]` par défaut.

## Pourquoi jumeler
Un auditeur Qualiopi, un financeur (OPCO, CDC) et un contrôleur (DREETS, DGFIP) regardent les mêmes prestations sous trois angles. Les incohérences entre eux sont le risque numéro un : BPF ≠ comptabilité, facture ≠ convention, heures facturées ≠ émargements.

## Points propres aux organismes de formation
| Sujet | À contrôler | Skill à mobiliser |
|---|---|---|
| TVA | Exonération de la formation professionnelle continue (CGI art. 261-4-4° a) : elle suppose une attestation délivrée par l'administration ; une fois obtenue elle s'applique à toute l'activité de formation concernée. Mention d'exonération sur les factures et conventions. Activités annexes (conseil, vente d'outils) : régime propre. | comptable |
| Comptabilité distincte | Suivi séparé de l'activité de formation quand l'organisme a d'autres activités (Code du travail, art. L6352-6 s.) | comptable |
| BPF | Produits par origine de financement, charges, heures-stagiaires : chaque ligne doit se rapprocher de la comptabilité et des dossiers | comptable + bpf |
| Commissaire aux comptes | Obligation propre aux dispensateurs de formation au-delà de seuils (Code du travail, art. R6352-19 s.) | commissaire-aux-comptes |
| Facturation | Mentions obligatoires, numérotation, subrogation OPCO, facture au financeur ≠ facture à l'entreprise ; réforme de la facturation électronique | comptable |
| Contrôle | Contrôle administratif et financier DREETS (réalité des actions, dépenses rattachables) et contrôle fiscal classique | controleur-fiscal |
| Sous-traitance | Factures de sous-traitants cohérentes avec les contrats (ind. 27) et avec la ligne sous-traitance du BPF | comptable + audit-formateur |

## Contrôles croisés à lancer (ordre conseillé)
1. **Convention ↔ facture ↔ encaissement** : même bénéficiaire, mêmes dates, même durée, même prix, même financeur.
2. **Émargements / traces de connexion ↔ heures facturées ↔ certificat de réalisation.**
3. **Accord de prise en charge ↔ facture au financeur** (montant, période, subrogation).
4. **Grand livre (comptes 70x formation) ↔ BPF cadre produits.**
5. **Contrats de sous-traitance ↔ factures fournisseurs ↔ BPF cadre sous-traitance.**
6. **FEC** : passer `controleur-fiscal` (analyse FEC) pour repérer écritures sans pièce, doublons, numérotation.

## Règles
- Jamais de chiffre estimé pour remplir une rubrique : `[À COMPLÉTER]`.
- Un écart se documente et s'explique ; il ne se lisse pas.
- Ces skills préparent le travail ; ils ne remplacent ni l'expert-comptable, ni le commissaire aux comptes, ni le certificateur.

---

<!-- knowledge/cpf-edof.md -->

# Module CPF / EDOF / Mon Compte Formation

Module activé UNIQUEMENT si le dossier ou l'organisme est concerné (profil OF : cpf_edof true, ou dossier financé CPF).
Les règles CPF/EDOF sont fixées par le Code du travail ET par les Conditions Générales d'Utilisation d'EDOF (Caisse des Dépôts), qui évoluent fréquemment : TOUJOURS vérifier la version en vigueur des CGU sur of.moncompteformation.gouv.fr avant conclusion à enjeu.

## Éligibilité (règle de fond)
- Sont éligibles au CPF les actions listées à l'art. L6323-6 C. trav. : notamment formations sanctionnées par une certification enregistrée au RNCP ou au Répertoire Spécifique (RS), bilans de compétences, VAE, permis de conduire (conditions), création/reprise d'entreprise (conditions) — périmètre exact à vérifier.
- **JAMAIS conclure qu'une formation est éligible parce que son thème paraît professionnel.** Vérifier : certification identifiée (n° RNCP/RS réel, actif, non échu — vérifiable sur francecompetences.fr), organisme habilité/partenaire pour cette certification (habilitation du certificateur), offre conforme dans EDOF.
- Depuis 2024, une **participation forfaitaire** du titulaire existe (montant revalorisé périodiquement — vérifier le montant en vigueur, exonérations : abondement employeur, demandeurs d'emploi... à vérifier).

## Points de contrôle d'un dossier CPF
1. Éligibilité démontrée (certification + habilitation + offre EDOF conforme).
2. Référencement OF actif dans EDOF ; **Qualiopi obligatoire** pour le référencement.
3. Inscription via la plateforme uniquement ; délais réglementaires entre inscription et entrée en formation (délai de réflexion : 11 jours ouvrés — À VÉRIFIER dans les CGU en vigueur) ; aucune inscription/paiement hors plateforme.
4. Entrée/sortie déclarées dans EDOF dans les délais des CGU ; assiduité tracée (émargement, traces d'apprentissage à distance conformes aux exigences CDC).
5. Service fait : déclaration de sortie, taux de réalisation, facturation via EDOF ; règles d'annulation/abandon/force majeure des CGU (conséquences financières selon le cas — vérifier la grille en vigueur).
6. **Sous-traitance CPF** : encadrée depuis la loi n° 2022-1587 et ses textes d'application (déclaration des sous-traitants, conditions notamment de certification Qualiopi du sous-traitant selon les cas, part maximale sous-traitée — règles précises à vérifier avant affirmation).
7. **Démarchage** : le démarchage commercial (téléphone, SMS, mail, réseaux sociaux) des titulaires pour le CPF est interdit (loi 2022-1587) — tolérances limitées (clients ayant un contrat en cours... à vérifier).
8. Fraude : la CDC contrôle et peut demander tout justificatif, déréférencer, exiger remboursement. Conserver tous les justificatifs (durée : voir CGU).

## Anti-hallucination spécifique
- Aucun numéro RNCP/RS supposé ; aucune habilitation présumée ; aucun statut EDOF affirmé sans vérification par l'utilisateur dans son espace EDOF.
- En cas de doute sur une règle CGU : citer la rubrique à consulter dans l'espace OF et marquer [À VÉRIFIER — RÈGLE ACTUELLE].

---

<!-- knowledge/financeurs-opco.md -->

# OPCO, FAF et autres financements

Règle d'or : **chaque financeur a ses propres règles** (plafonds, pièces, délais, formulaires, plateformes). Ne JAMAIS généraliser les règles d'un OPCO à un autre, ni d'un dispositif à un autre. Consulter le site officiel du financeur concerné pour la règle en vigueur.

## Cartographie (à confirmer selon le dossier)
- **11 OPCO** (entreprises, selon branche) : AFDAS, ATLAS, AKTO, OCAPIAT, OPCO 2i, Constructys, Mobilités, OPCO EP, Opco Santé, Uniformation, OPCOMMERCE. L'OPCO d'une entreprise se détermine par sa convention collective/IDCC (tables officielles : francecompetences.fr / travail-emploi.gouv.fr).
- **FAF des indépendants** : FIF PL, FAFCEA, AGEFICE, FAF PM, VIVEA, OCAPIAT (exploitants), FAFPêche... selon l'activité du travailleur indépendant.
- **Autres** : employeur (plan de développement des compétences), France Travail (AIF...), Régions, Agefiph, Transitions Pro (PTP), autofinancement.

## Workflow de contrôle d'un dossier OPCO/FAF
1. Identifier le financeur exact et le dispositif (plan PME, alternance, FNE, dispositif spécifique...).
2. Consulter les règles officielles actuelles du financeur (site OPCO, espace adhérent) si accessible ; sinon demander à l'utilisateur les conditions notifiées.
3. Contrôler dans l'ordre : demande de prise en charge AVANT le début de formation (règle usuelle — vérifier par financeur) → **accord de prise en charge** (numéro, montant, période couverte) → convention conforme à l'accord → réalisation tracée (émargements/traces conformes aux exigences du financeur) → certificat de réalisation → facturation conforme (montant ≤ accord, mentions exigées) → pièces justificatives transmises dans les délais.
4. Croiser systématiquement : dates de l'accord vs dates de réalisation ; bénéficiaire de l'accord vs émargements ; coût facturé vs plafond accordé ; intitulé/durée vs convention.
5. Sans accord de prise en charge écrit : statut **Manquant / risque élevé** (risque de non-paiement) — ne jamais présumer l'accord.

## Anti-hallucination spécifique
- Aucun montant de plafond, taux ou délai affirmé sans source du financeur concerné et date de consultation.
- Un « accord de principe » oral n'est pas un accord : demander la notification écrite.

---

<!-- knowledge/handicap.md -->

# Handicap et accessibilité

## Cadre
- Exigence Qualiopi transverse (indicateur 26 : expertises, outils, réseaux pour accueillir/accompagner/orienter les publics en situation de handicap) + obligations légales générales de non-discrimination et d'accessibilité (ERP le cas échéant) + **référent handicap obligatoire pour les CFA** (art. L6231-2 — à vérifier) ; pour les autres OF, le référent est une pratique attendue par les financeurs et le guide de lecture (statut exact selon activité : à vérifier).
- Acteurs ressources : Agefiph (et Ressources Handicap Formation), FIPHFP, MDPH, Cap emploi.

## Ce que le centre doit pouvoir DÉMONTRER (pas seulement déclarer)
1. Comment les besoins spécifiques sont identifiés (question d'accessibilité dans l'analyse du besoin/positionnement, mention sur les supports d'information — indicateur 1).
2. Comment l'adaptation ou l'orientation est organisée (procédure, référent, adaptation pédagogique/matérielle/organisationnelle, orientation vers un partenaire si l'accueil n'est pas possible).
3. Quelles ressources et partenaires sont mobilisables (liste réelle, contacts, conventions éventuelles).
4. Quelles preuves sont conservées (demandes reçues, adaptations réalisées, échanges, registre).
5. Quelles obligations s'appliquent réellement à SA structure et SON activité (CFA vs OF, ERP vs formation uniquement à distance...).

## Anti-hallucination spécifique
- Ne JAMAIS inventer une adaptation qui n'a pas été réellement proposée ou mise en œuvre. S'il n'y a jamais eu de bénéficiaire en situation de handicap, la preuve porte sur le processus et les moyens prévus, pas sur des cas fictifs.

---

<!-- knowledge/rgpd.md -->

# RGPD et confidentialité

Référence : RGPD + loi Informatique et Libertés ; doctrine et référentiels CNIL (cnil.fr) — vérifier les référentiels sectoriels applicables (gestion des inscriptions, vidéosurveillance, etc.).

## Principes appliqués par le plugin
- **Minimisation** : ne collecter/demander que les données utiles à la tâche en cours.
- Signaler à l'utilisateur toute donnée sensible repérée dans les documents fournis (santé, handicap précis, NIR...) et recommander de ne transmettre que le nécessaire, anonymisé quand possible.
- Jamais de données personnelles réelles dans les modèles/démonstrations (utiliser [PRÉNOM NOM], [DATE]...).

## Points de conformité OF (à documenter par l'organisme)
- Registre des traitements ; bases légales (contrat, obligation légale — BPF, financeurs — intérêt légitime, consentement selon les cas).
- Information des personnes (mentions sur bulletins d'inscription, convocations, plateformes LMS).
- Durées de conservation définies et appliquées (tenir compte des obligations financeurs/CDC qui imposent des durées minimales de conservation des justificatifs).
- Sécurité (accès, sauvegardes, chiffrement) ; contrats de sous-traitance art. 28 RGPD avec les prestataires (LMS, émargement électronique, visio...).
- Droits des personnes : procédure de réponse (accès, rectification, effacement dans les limites des obligations légales de conservation).
- Données de santé/handicap : ne collecter que l'information d'aménagement nécessaire, pas le diagnostic.

---

<!-- knowledge/seo-geo-of.md -->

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

---

<!-- knowledge/sources-officielles.md -->

# Registre des sources officielles

Ordre de priorité OBLIGATOIRE pour toute réponse réglementaire. Une source commerciale (blog, cabinet, éditeur de logiciel) peut donner une piste mais ne doit JAMAIS être la seule preuve d'une obligation.

## Ordre de priorité

1. **Légifrance** — textes légaux et réglementaires — https://www.legifrance.gouv.fr
2. **Ministère du Travail / emploi / formation professionnelle** — https://travail-emploi.gouv.fr
3. **Référentiel national qualité + Guide de lecture Qualiopi (dernière version en vigueur)** — publié par le ministère du Travail
4. **France compétences** — https://www.francecompetences.fr (RNCP/RS, régulation)
5. **DREETS compétente** — https://dreets.gouv.fr — et portail **Mon Activité Formation** (déclaration d'activité, BPF) — https://mesdemarches.emploi.gouv.fr
6. **Caisse des Dépôts / EDOF / Mon Compte Formation** — https://www.of.moncompteformation.gouv.fr (Espace des Organismes de Formation) et https://www.moncompteformation.gouv.fr
7. **Service-Public.fr (professionnels)** — https://entreprendre.service-public.fr
8. **CNIL** (données personnelles) — https://www.cnil.fr
9. **Sites officiels des OPCO / FAF / financeurs** — uniquement pour les règles propres au financeur concerné (voir `financeurs-opco.md`)
10. **Agefiph** — https://www.agefiph.fr — et acteurs institutionnels du handicap (FIPHFP, Ressources Handicap Formation)
11. Toute autre source officielle pertinente selon le dispositif (URSSAF, DGCCRF, ministères certificateurs…)

## Références clés vérifiées

| Référence | Objet | Lien | Version/date | verified_at |
|---|---|---|---|---|
| Code du travail, 6e partie (art. L6111-1 s.) | Cadre général formation professionnelle | https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006122436 | consolidée en continu | 2026-08-07 |
| Art. L6313-1 C. trav. | 4 catégories d'actions de développement des compétences | https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037385660 | consolidée | 2026-08-07 |
| Art. L6316-1 s. C. trav. | Obligation de certification qualité (Qualiopi) pour les fonds publics/mutualisés | https://www.legifrance.gouv.fr/codes/id/LEGISCTA000037374089 | consolidée | 2026-08-07 |
| Décret n° 2019-565 du 6 juin 2019 | Référentiel national qualité (RNQ) — 7 critères | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565539 | en vigueur jusqu'au 31/10/2026 | 2026-08-07 |
| Arrêté du 6 juin 2019 | 32 indicateurs du RNQ | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038565568 | en vigueur jusqu'au 31/10/2026 | 2026-08-07 |
| **Décret n° 2026-728 du 1er août 2026** | **Révision du RNQ — 33 indicateurs, en vigueur au 1er novembre 2026** | https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054608509 | JO du 02/08/2026 | 2026-08-07 |
| Guide de lecture Qualiopi V9 | Interprétation officielle des indicateurs (version en vigueur à la date de vérification) | https://travail-emploi.gouv.fr/sites/travail-emploi/files/2024-07/guide_qualiopi_0.pdf | V9 (2024) — une nouvelle version est attendue avec le référentiel révisé : VÉRIFIER avant usage | 2026-08-07 |
| Art. L6351-1 s. et R6351-1 s. C. trav. | Déclaration d'activité (NDA) | https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006145917 | consolidée | [À VÉRIFIER à l'usage] |
| Art. L6352-11 C. trav. | Bilan pédagogique et financier (BPF) | https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037385403 | consolidée | [À VÉRIFIER à l'usage] |
| Art. L6353-1 s. C. trav. | Conventions, contrats, informations du stagiaire | https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006145918 | consolidée | [À VÉRIFIER à l'usage] |
| Conditions générales d'utilisation EDOF (CDC) | Règles CPF/EDOF opposables aux OF référencés | https://www.of.moncompteformation.gouv.fr (rubrique documentation/CGU) | version en vigueur À VÉRIFIER (les CGU évoluent régulièrement) | [À VÉRIFIER à l'usage] |
| Loi n° 2022-1587 du 19/12/2022 | Interdiction du démarchage CPF | https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046771066 | en vigueur | [À VÉRIFIER à l'usage] |

## Règle d'usage

- Avant toute conclusion à enjeu fondée sur une ligne dont `verified_at` a plus de 6 mois ou vaut `[À VÉRIFIER à l'usage]` : effectuer une recherche web sur la source primaire, mettre à jour la ligne (ou signaler l'impossibilité de vérifier).
- Toujours citer dans la réponse : source + lien + date de consultation.
- Les URLs profondes changent : en cas de lien mort, repasser par la racine du site officiel, jamais par un site tiers.

---

<!-- knowledge/sous-traitance-formateurs.md -->

# Sous-traitants et formateurs

## Formateurs (internes et externes)
- Exigences Qualiopi : compétences déterminées, mobilisées et évaluées (indicateur 21) ; développement des compétences des salariés (indicateur 22) ; coordination des intervenants (indicateur 18).
- Dossier intervenant type : CV à jour, diplômes/titres, justificatifs d'expérience, référencement des compétences vs prestations confiées, contrat (travail ou prestation), évaluation périodique (retours stagiaires, observation), plan de professionnalisation.

## Sous-traitance
- Exigence Qualiopi : indicateur 27 — s'assurer de la conformité du sous-traitant au RNQ pour les prestations confiées (renforcé par le référentiel révisé 2026 : traçabilité contractuelle — voir transition-rnq-2026.md).
- Contrat de sous-traitance écrit : périmètre confié, exigences qualité, obligations documentaires (émargements, évaluations), confidentialité/RGPD, assurances.
- Pièces administratives : selon les seuils de vigilance (obligations de l'art. L8222-1 C. trav. pour les contrats ≥ seuil — attestation de vigilance URSSAF, etc. — seuil et liste à vérifier), NDA du sous-traitant le cas échéant.
- **CPF** : règles spécifiques de déclaration et de qualité des sous-traitants (loi 2022-1587 + CGU EDOF) — voir cpf-edof.md ; ne pas généraliser aux autres financements.
- Contrôle continu : le donneur d'ordre reste responsable de la qualité ; prévoir évaluation du sous-traitant et conservation des preuves de contrôle.

---

<!-- knowledge/transition-rnq-2026.md -->

# Transition RNQ 2026 — décret n° 2026-728

> **Mise à jour 2026-11-15 : la transition est terminée. Lire `rnq-2026-revision.md`, qui prime sur ce fichier.**

**Situation vérifiée le 2026-08-07.** À revérifier à chaque usage : des textes d'application, un nouvel arrêté et un nouveau guide de lecture peuvent avoir été publiés depuis.

## Ce qui est établi (source primaire)

- Le **décret n° 2026-728 du 1er août 2026** (JO du 02/08/2026) révise le référentiel national qualité.
  Source : https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054608509
- **Entrée en vigueur : 1er novembre 2026.**
- Les **7 critères sont conservés**.
- Le référentiel passe à **33 indicateurs**, avec des indicateurs généraux et des indicateurs spécifiques (alternance/apprentissage, certifications professionnelles).
- Évolutions notables annoncées par le texte : prévention des violences sexistes et sexuelles, du harcèlement et des discriminations (indicateur 12 révisé) ; accompagnement renforcé des apprentis ; gouvernance CFA (conseil de perfectionnement, référent handicap) ; sous-traitance et portage salarial (traçabilité contractuelle, conformité au référentiel) ; évaluation pédagogique avec plan d'amélioration (indicateur 33).

## Règles de conduite pour le plugin

1. **Jusqu'au 31/10/2026** : la base `knowledge/rnq/` (32 indicateurs, décret 2019-565 + arrêté du 6 juin 2019, guide de lecture V9) est le référentiel applicable aux audits.
2. **À partir du 01/11/2026** : le référentiel révisé s'applique. La correspondance ancien/nouveau indicateur N'EST PAS établie dans cette base : NE PAS transposer les numéros d'indicateurs de mémoire. Avant tout audit blanc ou analyse d'indicateur portant sur une échéance postérieure au 01/11/2026 :
   - vérifier en ligne le texte du décret 2026-728 et son éventuel arrêté d'application ;
   - vérifier si un nouveau guide de lecture a été publié (travail-emploi.gouv.fr) ;
   - le signaler à l'utilisateur et travailler à partir du texte vérifié, pas de cette base.
3. **Entre aujourd'hui et le 01/11/2026** : pour un audit programmé après le 01/11/2026, préparer sur le référentiel révisé ; pour un audit avant cette date, préparer sur le référentiel actuel en signalant la transition.
4. Les modalités transitoires (certificats en cours, audits de surveillance) n'étaient pas explicitées dans le texte au 2026-08-07 : statut `[À VÉRIFIER — RÈGLE ACTUELLE]`, et le certificateur de l'organisme est la source pertinente pour le calendrier applicable à son cycle.

---

<!-- knowledge/veille-methode.md -->

# Veille — méthode (indicateurs 23, 24, 25 ; appui 26)

## Les quatre veilles
| Veille | Ind. | Objet | Sources prioritaires |
|---|---|---|---|
| Légale et réglementaire | 23 | Droit de la formation, Qualiopi, CPF, financeurs, RGPD | Légifrance, travail-emploi.gouv.fr, France compétences, CDC/EDOF, CNIL, OPCO de l'organisme |
| Métiers, compétences, emplois | 24 | Évolutions des secteurs où l'organisme forme — **une veille par domaine de formation** | Observatoires de branche, OPCO, France Travail, France compétences (RNCP/RS), fédérations professionnelles |
| Pédagogique et technologique | 25 | Modalités, outils, IA, distanciel | Centre Inffo, FFFOD, publications de recherche, éditeurs (à titre de repérage) |
| Handicap | 26 | Réseau, expertises, outils d'accueil | Agefiph, Ressources Handicap Formation, FIPHFP |

## Ce qui vaut preuve
La collecte ne prouve rien. L'auditeur attend la chaîne complète :
**source datée → information retenue → impact pour l'organisme → décision → trace de l'action (document modifié, formateur informé, programme mis à jour).**

## Format d'une entrée
`date de consultation | type (23/24/25/26) | domaine | source + lien | date/version du texte | nature (obligation légale / exigence Qualiopi / règle financeur / bonne pratique) | résumé | impact | action décidée | responsable | échéance | preuve de réalisation`

## Rythme conseillé (bonne pratique, pas une obligation chiffrée)
- Réglementaire : mensuel, et à chaque alerte.
- Métiers : trimestriel par domaine.
- Pédagogique : trimestriel.
- Revue de veille : au moins deux fois par an, avec compte rendu daté.

## Avec l'API (script `api/agents.mjs veille`)
Le script télécharge les pages listées dans `api/sources-veille.json` et dans les domaines du centre, détecte ce qui a changé depuis le dernier passage, puis demande au modèle de résumer **uniquement le texte récupéré**. Chaque entrée sort avec le statut « à valider » : un humain confirme l'impact et décide de l'action. Sans cette validation, l'entrée n'est pas une preuve.

## Sans API (ChatGPT, Claude, Grok avec recherche web)
Demander : « Fais ma veille du mois ». L'assistant cherche d'abord sur les sources officielles, cite lien et date, et remplit le tableau. Sans accès web : il le dit et ne produit aucune « actualité » de mémoire.

---

<!-- knowledge/vie-administrative.md -->

# Vie administrative de l'organisme de formation

Statut des règles : obligations légales (Code du travail) sauf mention contraire. Vérifier la version en vigueur avant conclusion à enjeu (voir `sources-officielles.md`).

## Déclaration d'activité (NDA)
- Tout prestataire concluant des conventions/contrats de formation dépose une déclaration d'activité auprès de la DREETS compétente dans les délais légaux suivant la première convention/contrat (art. L6351-1 s. C. trav. — délai exact à vérifier avant affirmation).
- Portail : Mon Activité Formation (mesdemarches.emploi.gouv.fr).
- Le NDA doit figurer sur les documents contractuels avec la mention type « Déclaration d'activité enregistrée sous le n° … auprès du préfet de région … ». **Interdiction légale** d'utiliser une formulation laissant croire à un agrément de l'État. Le NDA ne vaut ni agrément ni certification qualité.
- Mises à jour : changements (adresse, dirigeant, forme juridique...) à déclarer ; la déclaration devient caduque en l'absence d'activité / de BPF (conditions exactes à vérifier).

## Bilan pédagogique et financier (BPF)
- Obligation annuelle (art. L6352-11) — voir `bpf.md`.

## Règlement intérieur
- Requis pour les organismes de formation dans les conditions des art. L6352-3 s. C. trav. (contenu : santé/sécurité, discipline, représentation des stagiaires pour certaines actions). Vérifier applicabilité selon durée/type d'actions.

## Documents contractuels
- Convention de formation (clients professionnels) ; contrat de formation professionnelle avec informations précontractuelles et délai de rétractation pour les particuliers finançant eux-mêmes (art. L6353-3 s. — modalités à vérifier) ; programme ; convocation ; certificat de réalisation.
- Obligation d'information préalable du stagiaire (art. L6353-8 : programme, objectifs, moyens, encadrement, modalités d'évaluation — périmètre exact à vérifier).

## Conservation et classement
- Conserver les justificatifs pédagogiques, administratifs et comptables. Durées : selon la nature des pièces (comptable, fiscale, contractuelle, financeur — la CDC et les OPCO imposent leurs propres durées). Ne pas affirmer une durée sans la vérifier pour le cas précis.
- Bonne pratique : arborescence par dossier de formation + par indicateur Qualiopi (matrice de preuves, skill preuves).

## Assurances et mentions
- Responsabilité civile professionnelle (bonne pratique forte, parfois exigée contractuellement). Mentions légales sur site et documents commerciaux (droit commun).

## Sous-traitance, formateurs, RGPD, réclamations, veille
- Voir fichiers dédiés : `sous-traitance-formateurs.md`, `rgpd.md`, et les indicateurs du critère 7 et 6 dans `rnq/`.

---

<!-- knowledge/schemas/audit.yaml -->

# Schéma Audit — préparation d'audit blanc Qualiopi
audit:
  type: ""                  # blanc / initial / surveillance / renouvellement
  date_prevue: ""
  certificateur: ""
  referentiel_applicable: "" # RNQ 32 indicateurs (jusqu'au 31/10/2026) ou RNQ révisé 2026 (dès 01/11/2026) — voir transition-rnq-2026.md
  perimetre:
    categories_actions: []
    sites: []
    echantillon_dossiers: []
  lignes:                   # une ligne par indicateur applicable
    - indicateur: ""
      exigence: ""          # résumé fidèle de l'attendu
      preuves_disponibles: []
      manques: []
      risque: ""            # faible / moyen / élevé + pourquoi
      statut: ""            # Conforme / À sécuriser / Manquant / N.A. / À vérifier
      action: ""
  plan_action: []           # voir non-conformite.yaml -> plan_action
  simulation_entretien: []  # questions/réponses fondées UNIQUEMENT sur les pratiques et preuves réelles

---

<!-- knowledge/schemas/dossier-formation.yaml -->

# Schéma Dossier Formation — utilisé par check-dossier, cpf-edof, opco
dossier_formation:
  reference: ""
  type: ""                  # individuel / intra / inter
  categorie_action: ""      # AFC / CBC / VAE / CFA
  beneficiaires: []         # identité SANS données sensibles inutiles
  client: ""                # entreprise ou particulier
  financeur: ""             # CPF, OPCO (lequel), employeur, autofinancement, FAF, autre
  formation:
    intitule: ""
    objectifs: []
    duree_heures: ""
    dates: { debut: "", fin: "" }
    modalite: ""            # présentiel / distanciel / hybride / AFEST
    lieu_ou_plateforme: ""
    tarif: ""
    intervenants: []
    certification_visee: "" # code RNCP/RS le cas échéant — jamais inventé
  pieces:
    avant: []               # analyse besoin, positionnement, programme, devis, convention/contrat, convocation, prise en charge...
    pendant: []             # émargements/traces, évaluations intermédiaires, incidents...
    apres: []               # évaluation des acquis, satisfaction, certificat de réalisation, facture...
  # Chaque pièce référencée suit le schéma preuve.yaml
  controles_coherence:      # champs à croiser systématiquement entre toutes les pièces
    - identite_beneficiaire
    - intitule_formation
    - dates_et_duree
    - horaires
    - modalite
    - tarif
    - financeur_et_accord
    - intervenant
    - objectifs
    - signatures_et_dates_de_signature

---

<!-- knowledge/schemas/non-conformite.yaml -->

# Schéma Non-conformité — traitement d'un écart d'audit
non_conformite:
  id: ""
  audit_source: ""              # initial / surveillance / renouvellement + date + certificateur
  indicateur: ""
  type: ""                      # mineure / majeure (selon qualification du certificateur — ne pas requalifier)
  formulation_exacte: ""        # copier la formulation EXACTE de l'auditeur, sans reformulation
  constat: ""                   # les faits
  cause_racine: ""              # analyse (5 pourquoi, etc.)
  correction_immediate: ""      # traitement du cas d'espèce
  action_corrective: ""         # suppression de la cause racine
  prevention: ""                # extension aux situations similaires
  preuves_existantes: []        # ce qui existe DÉJÀ — jamais fabriqué rétroactivement
  preuves_nouvelles: []         # nouvelles pièces, datées de leur vraie date de création
  reponse_certificateur: ""     # projet de réponse
  plan_action:
    - action: ""
      responsable: ""
      echeance: ""
      preuve_attendue: ""
      statut: ""                # à faire / en cours / réalisé
  statut_ecart: ""              # "réponse transmise", "en attente de décision du certificateur" — JAMAIS "levé" (seul le certificateur statue)
  echeance_reponse: ""          # délai fixé par le certificateur — à vérifier dans le courrier d'audit, jamais supposé

---

<!-- knowledge/schemas/preuve.yaml -->

# Schéma Preuve — matrice de preuves Qualiopi et pièces de dossier
preuve:
  id: ""
  nom_document: ""
  type: ""                  # procédure, enregistrement, contrat, trace numérique, capture, attestation...
  date_document: ""         # date réelle portée par la pièce — jamais inventée
  periode_couverte: ""
  prestation_liee: ""       # référence du dossier/prestation — une preuve non rattachée est fragile
  indicateurs_lies: []      # ex: [1, 4, 5]
  emplacement: ""           # où la pièce est classée/conservée
  statut: ""                # Conforme / À sécuriser / Manquant / N.A. / À vérifier
  examen_contenu: false     # true uniquement si le CONTENU a été réellement examiné
  problemes: []             # périmée, incohérente, non signée, non datée, non rattachée...
  action: ""

---

<!-- knowledge/schemas/profil-of.yaml -->

# Schéma Profil OF — fichier de configuration persistant (profil-of.yaml dans le dossier de travail)
# Toute valeur inconnue reste "[À COMPLÉTER]" — ne jamais inventer.
profil_of:
  updated_at: ""            # date ISO de dernière mise à jour
  identite:
    raison_sociale: ""
    nom_commercial: ""
    forme_juridique: ""     # SAS, SARL, EI, association...
    siren: ""               # 9 chiffres — ne jamais inventer
    siret: ""               # 14 chiffres — ne jamais inventer
    nda: ""                 # numéro de déclaration d'activité — ne vaut ni agrément ni label qualité
    nda_region: ""          # DREETS d'enregistrement
    adresse: ""
    representant_legal: ""
    contact_administratif: ""
    site_web: ""
  activite:
    categories_actions: []  # parmi: AFC (actions de formation), CBC (bilan de compétences), VAE, CFA (apprentissage)
    modalites: []           # presentiel / distanciel / hybride / AFEST
    publics: []             # salariés, demandeurs d'emploi, particuliers, alternants...
    domaines: []
  qualiopi:
    statut: ""              # non_certifie / en_cours / certifie
    perimetre: []           # catégories couvertes par le certificat
    certificateur: ""
    date_certification: ""
    date_prochain_audit: "" # surveillance ou renouvellement
    type_prochain_audit: "" # initial / surveillance / renouvellement
  financements:
    financeurs_utilises: [] # OPCO (lesquels), CPF/EDOF, employeurs, autofinancement, FAF, France Travail...
    cpf_edof: false
    edof_habilitations: ""  # certifications RNCP/RS portées, habilitations
  organisation:
    referent_qualite: ""
    referent_handicap: ""   # obligatoire pour les CFA ; recommandé sinon (à vérifier selon activité)
    formateurs_internes: []
    sous_traitants: []
    regles_internes: ""     # modèles maison, procédures existantes