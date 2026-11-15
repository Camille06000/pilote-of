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
