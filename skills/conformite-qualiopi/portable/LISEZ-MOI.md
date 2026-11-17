# Pilote OF — mode d'emploi (ChatGPT, Claude, Grok, ou API)

Le même outil fonctionne partout. Choisissez votre assistant et suivez les trois étapes.

## Le plus rapide
Ouvrez `INSTALLER-AVEC-UNE-IA.md`, copiez le texte du cadre et collez-le dans votre assistant (Le Chat de Mistral, ChatGPT, Claude, Grok…). Il s'installe tout seul.

## Ce que contient le paquet
| Élément | À quoi il sert |
|---|---|
| `portable/prompt-universel.md` | Les consignes à coller dans votre assistant |
| `portable/base-de-connaissances.md` | Référentiel Qualiopi (33 indicateurs), règles CPF/OPCO, BPF, comptabilité, veille, SEO/GEO |
| `portable/agents.md` | Les dix agents par domaine |
| `portable/modeles-documents.md` | 34 modèles : convention, programme, émargement, certificat de réalisation… |
| `dashboard/index.html` | Le tableau de bord : double-cliquez, il s'ouvre dans votre navigateur |
| `api/` | Pour faire tourner les agents avec DeepSeek (ou OpenAI, Grok) |

## ChatGPT
1. Créez un GPT personnalisé (ou un Projet).
2. Collez tout le contenu de `prompt-universel.md` dans les instructions.
3. Ajoutez comme fichiers de connaissance : `base-de-connaissances.md`, `agents.md`, `modeles-documents.md`.

## Grok
1. Créez un Projet (espace de travail).
2. Collez `prompt-universel.md` dans les instructions du projet.
3. Joignez les trois mêmes fichiers.

## Claude
- Le plus simple : installez le plugin `pilote-of` (tout est inclus, avec les skills comptables).
- Sinon, dans un Projet : mêmes étapes que ci-dessus.

Dans les trois cas, activez la recherche web : l'assistant en a besoin pour vérifier les textes officiels et faire la veille.

## Premières phrases à essayer
- « Configure mon centre. »
- « Fais un audit blanc. » puis déposez vos pièces.
- « Contrôle ce dossier de formation. »
- « Rédige la convention pour [client], [formation], [dates], [prix]. »
- « Prépare le questionnaire de positionnement de ma formation [nom]. »
- « Fais ma veille du mois. »
- « Écris la page de ma formation [nom] pour Google et pour les IA. »
- « Rapproche mes factures et mes conventions. »
- « Où en est-on ? » en joignant l'export du tableau de bord.

## Le tableau de bord
Ouvrez `dashboard/index.html`. Remplissez « Mon centre » : les indicateurs qui ne vous concernent pas passent seuls en « N.A. ». Notez pour chaque indicateur la preuve que vous avez réellement. Le bouton « Exporter » crée un fichier de sauvegarde que vous pouvez donner à votre assistant.
Vos données restent dans votre navigateur. Rien n'est envoyé nulle part.

## Brancher une clé API (le plus simple)
Dans le tableau de bord, onglet « Mon centre », carte « Intelligence artificielle » : choisissez le fournisseur, collez la clé, indiquez le nom du modèle, cliquez « Tester la connexion ». Aucune installation. La clé reste dans votre navigateur.
Si votre navigateur bloque l'appel direct, ou pour la veille automatique, utilisez le serveur local ci-dessous.

## Le serveur local (veille automatique)
Il faut Node.js (version 18 ou plus) sur l'ordinateur.
1. Dans le dossier `api`, copiez `.env.example` sous le nom `.env` et collez-y votre clé DeepSeek.
2. Copiez `centre.example.json` sous le nom `centre.json` et remplissez-le (ou remplissez « Mon centre » dans le tableau de bord).
3. Dans un terminal, depuis le dossier `api` : `node agents.mjs serve`, puis ouvrez `http://localhost:8787`.

L'onglet « Documents » rédige alors conventions, programmes et questionnaires à partir de vos informations (sans l'API, il prépare le modèle avec la fiche de votre centre). L'onglet « Agents » permet d'interroger chaque agent, et l'onglet « Veille » de lancer la veille automatique. Pour changer de fournisseur, modifiez `LLM_PROVIDER` dans `.env`.

La veille automatique lit les pages listées dans `api/sources-veille.json`. Remplacez les adresses d'accueil par les pages d'actualités de vos propres sources (votre OPCO, votre branche). Chaque entrée arrive « à valider » : c'est votre décision, notée dans le tableau de bord, qui fait la preuve en audit.

## Limites
Cet outil aide à préparer. Il ne remplace ni votre certificateur, ni votre expert-comptable, ni un conseil juridique. Les fiches du référentiel révisé viennent de sources secondaires : faites vérifier chaque règle sur le texte officiel.
