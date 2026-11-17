<p align="center"><img src="docs/logo-horizontal.svg" alt="Pilote OF" width="420"></p>

<p align="center"><b>Le pilote de conformité des centres de formation français.</b><br>
Qualiopi à 33 indicateurs · dossiers · CPF / OPCO · comptabilité et BPF · veille · SEO / GEO<br>
Utilisable dans Claude, ChatGPT, Grok, ou par API (DeepSeek, OpenAI, xAI).</p>

---

## En 48 secondes

[![Voir la vidéo explicative](docs/video-apercu.jpg)](docs/pilote-of-video-explicative.mp4)

*Cliquez sur l'image pour ouvrir la vidéo (`docs/pilote-of-video-explicative.mp4`).*

### Une vidéo par fonction (format vertical)

| Fonction | Vidéo |
|---|---|
| Tableau de bord | [docs/videos/pilote-of-1-tableau-de-bord.mp4](docs/videos/pilote-of-1-tableau-de-bord.mp4) |
| Agents par domaine | [docs/videos/pilote-of-2-agents.mp4](docs/videos/pilote-of-2-agents.mp4) |
| Veille | [docs/videos/pilote-of-3-veille.mp4](docs/videos/pilote-of-3-veille.mp4) |
| Contrôle croisé | [docs/videos/pilote-of-4-controle-croise.mp4](docs/videos/pilote-of-4-controle-croise.mp4) |
| SEO / GEO | [docs/videos/pilote-of-5-seo-geo.mp4](docs/videos/pilote-of-5-seo-geo.mp4) |
| Documents assistés par l'IA | [docs/videos/pilote-of-6-documents-ia.mp4](docs/videos/pilote-of-6-documents-ia.mp4) |

## Pourquoi

Depuis le 1er novembre 2026, le référentiel Qualiopi compte **33 indicateurs** (décret n° 2026-728 du 1er août 2026). Et un centre de formation est regardé par trois personnes à la fois :

| Qui | Ce qu'il regarde |
|---|---|
| L'auditeur Qualiopi | vos preuves, indicateur par indicateur |
| Le financeur (OPCO, CPF) | vos heures, vos accords, vos factures |
| Le contrôleur (DREETS, impôts) | vos comptes, votre TVA, votre BPF |

Un écart entre les trois, et c'est une non-conformité. Pilote OF rapproche les trois.

## Ce que vous obtenez

### Un tableau de bord qui s'ouvre d'un double-clic

![Synthèse du tableau de bord](docs/tableau-de-bord-synthese.png)

Un seul fichier, sans installation, sans compte. Vous décrivez votre centre : les indicateurs qui ne vous concernent pas passent seuls en « non applicable ». Pour chaque indicateur : un statut, la preuve que vous avez réellement, ce qui manque. Vos données restent dans votre navigateur.

![Suivi des indicateurs](docs/tableau-de-bord-indicateurs.png)

*Captures réalisées avec des données fictives.*

### Des documents rédigés avec l'IA

![Rédaction de documents](docs/tableau-de-bord-documents.png)

Convention, contrat, programme, devis, convocation, questionnaires d'analyse du besoin, de positionnement et de satisfaction, certificat de réalisation : 33 modèles. Vous écrivez ce que vous savez (client, dates, durée, prix), l'IA remplit le modèle. Ce qui n'est pas fourni reste marqué « à compléter ». Rien n'est signé, daté ni inventé à votre place.

### Dix agents, un par domaine

| Agent | Ce qu'il fait |
|---|---|
| Qualité | Audit blanc, preuves, non-conformités, plan d'action, simulation d'entretien |
| Administratif | Contrôle et rédaction des pièces d'un dossier (34 modèles inclus) |
| Pédagogie | Objectifs, positionnement, évaluations, suivi à distance |
| Financement | CPF / EDOF, OPCO, FAF : recevabilité et service fait |
| Comptabilité | TVA, factures, BPF, contrôles croisés formation ↔ comptes |
| Veille | Réglementaire, métiers, pédagogique, handicap |
| Handicap | Référent, accueil, adaptations, réseau |
| Formateurs | Qualification des intervenants, sous-traitance |
| SEO / GEO | Pages formation par intention de recherche, visibles sur Google et citées par les IA |
| Métier | Un agent par domaine que vous enseignez, pour la veille des métiers |

### Une veille qui sert de preuve

Source officielle → impact pour le centre → décision → trace. Le script de veille lit vos sources, repère ce qui a changé et propose un résumé « à valider ». C'est votre décision, notée dans le tableau de bord, qui fait la preuve en audit.

### Trois skills comptables

`comptable`, `controleur-fiscal`, `commissaire-aux-comptes`, issus du projet [Paperasse](https://github.com/romainsimon/paperasse) de Romain Simon (licence MIT).

## Installation

### Claude
Depuis la racine du dépôt, créez le fichier d'installation :

```bash
zip -r ../pilote-of.plugin . -x ".git/*"
```

Déposez `pilote-of.plugin` dans Claude et acceptez l'installation. Dites ensuite : « configure mon centre ».

### ChatGPT ou Grok
Suivez [`skills/conformite-qualiopi/portable/LISEZ-MOI.md`](skills/conformite-qualiopi/portable/LISEZ-MOI.md) : un texte de consignes à coller, trois fichiers à joindre.

### Tableau de bord seul
Ouvrez [`skills/conformite-qualiopi/dashboard/index.html`](skills/conformite-qualiopi/dashboard/index.html) dans votre navigateur.

### Agents par API (DeepSeek, OpenAI, xAI)
Node.js 18 ou plus, aucune dépendance.

```bash
cd skills/conformite-qualiopi/api
cp .env.example .env            # collez votre clé dans ce fichier
cp centre.example.json centre.json
node agents.mjs list            # les agents disponibles
node agents.mjs ask qualite "Que montrer pour l'indicateur 2 ?"
node agents.mjs doc convention-formation "Client X, 2 stagiaires, 14 h, 12-13/01/2027"
node agents.mjs veille          # veille sur vos sources
node agents.mjs serve           # tableau de bord + agents sur http://localhost:8787
```

## Premières phrases à essayer

- « Fais un audit blanc. »
- « Contrôle ce dossier de formation. »
- « Rapproche mes factures et mes conventions. »
- « Fais ma veille du mois. »
- « Écris la page de ma formation pour Google et pour les IA. »
- « Où en est-on ? »

## Les règles que l'outil s'impose

1. **Rien d'inventé** : ni preuve, ni date, ni signature, ni numéro, ni accord de financement, ni article de loi.
2. **Jamais d'antidatation.** L'outil refuse et propose la régularisation honnête, datée du jour.
3. **Chaque règle a sa nature et sa source** : loi, Qualiopi, financeur ou bonne pratique.
4. **Une pièce n'est « conforme » qu'après lecture de son contenu.**
5. **Seul le certificateur lève une non-conformité.**

## Limites

- Les fiches sur le référentiel révisé de novembre 2026 viennent de sources secondaires. Elles sont marquées « à vérifier » : lisez le décret, l'arrêté et le guide de lecture en vigueur avant de conclure.
- Pilote OF aide à préparer. Il ne remplace ni votre certificateur, ni votre expert-comptable, ni votre commissaire aux comptes, ni un conseil juridique, et ne garantit pas le résultat d'un audit.
- Qualiopi est une marque de l'État français. Ce projet n'est ni certifié Qualiopi, ni affilié au ministère du Travail ou à France compétences.

## Contenu du dépôt

```
skills/conformite-qualiopi/   le pilote : agents, base de connaissances, modèles, tableau de bord, API
skills/comptable/             Paperasse (MIT)
skills/controleur-fiscal/     Paperasse (MIT)
skills/commissaire-aux-comptes/  Paperasse (MIT)
docs/                         logo, captures, vidéo
video/                        source de la vidéo (HTML animé)
```

## Crédits

- Base qualité, dossiers, financeurs et modèles : FormaPilot FR — Webiaprod AI.
- Skills comptables : [Paperasse](https://github.com/romainsimon/paperasse), Romain Simon, licence MIT (`LICENCE-PAPERASSE-MIT.txt`), repris sans modification hors dossier d'évaluations.
