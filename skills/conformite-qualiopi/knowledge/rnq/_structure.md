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
