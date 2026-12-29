# Estimation de la dépense énergétique : Mifflin-St Jeor et NAP

> **Portée.** Ce document méthodologique concerne les adultes en population générale. Il explique comment estimer la dépense énergétique de repos (DER) avec Mifflin-St Jeor, comment chiffrer le niveau d’activité physique (NAP), puis comment estimer la dépense énergétique totale. Les résultats sont des estimations, pas des mesures ni des prescriptions individuelles. L’EFSA utilise le terme **PAL** (*physical activity level*), équivalent au NAP.

## 1. Évaluation de la DER par la formule de Mifflin-St Jeor

### 1.1. Formules et unités

Pour une **femme** :

$$DER = 10 \times P + 6{,}25 \times T - 5 \times A - 161$$

Pour un **homme** :

$$DER = 10 \times P + 6{,}25 \times T - 5 \times A + 5$$

| Paramètre | Signification | Unité |
|---|---|---|
| $P$ | Poids corporel | kg |
| $T$ | Taille | cm |
| $A$ | Âge | années |
| $DER$ | Dépense énergétique de repos estimée | kcal/j |

La publication originale est [Mifflin et al., 1990, PMID 2305711, DOI 10.1093/ajcn/51.2.241](https://pubmed.ncbi.nlm.nih.gov/2305711/). Dans ce document, **DER** désigne la valeur prédite par cette équation. L’ANSES emploie « métabolisme de base » et l’EFSA « *resting energy expenditure* » ; les protocoles de mesure peuvent différer, donc une DER prédite ne doit pas être présentée comme une mesure directe.

### 1.2. Exemple de calcul

Hypothèses pédagogiques : femme de **30 ans**, pesant **60 kg**, mesurant **165 cm**.

$$DER = 10 \times 60 + 6{,}25 \times 165 - 5 \times 30 - 161 = 1\,320{,}25\ \text{kcal/j}$$

La DER estimée est donc d’environ **1 320 kcal/j**. L’arrondi est effectué uniquement à la fin du calcul.

### 1.3. Performance de l’équation

| Référence | Population ou méthode | Résultat utile pour l’interprétation |
|---|---|---|
| [Mifflin et al., 1990, DOI 10.1093/ajcn/51.2.241](https://pubmed.ncbi.nlm.nih.gov/2305711/) | 498 adultes sains, dont 247 femmes | Dans cette cohorte, Harris-Benedict originale surestimait la DER mesurée d’environ 5 %. |
| [Frankenfield et al., 2005, DOI 10.1016/j.jada.2005.02.005](https://pubmed.ncbi.nlm.nih.gov/15883556/) | Revue systématique comparant notamment Harris-Benedict, Mifflin-St Jeor, Owen et OMS/FAO/ONU | Mifflin-St Jeor était l’équation la plus fiable, avec le plus grand nombre de prédictions dans ±10 % de la calorimétrie indirecte et la plage d’erreur la plus étroite. |
| [Frankenfield, 2013, DOI 10.1016/j.clnu.2013.03.022](https://pubmed.ncbi.nlm.nih.gov/23631843/) | 337 adultes ambulatoires | Précision de 82 % dans ±10 %, sans biais significatif ; 87 % chez les personnes non obèses et 75 % chez les personnes obèses. Les autres équations testées tendaient à surestimer la DER. |
| [Thom et al., 2020, DOI 10.1017/jns.2020.11](https://pubmed.ncbi.nlm.nih.gov/32595965/) | 125 femmes saines, IMC de 17 à 44 kg/m² | Environ 71,2 % des prédictions de Mifflin-St Jeor contre 60,8 % pour Harris-Benedict originale étaient dans ±10 %. Le biais moyen était respectivement de 0 et +78 kcal/j, avec des erreurs individuelles persistantes. |

**Mifflin-St Jeor est donc un choix par défaut raisonnable en population générale, mais pas un gagnant universel.** Hasson et al. (2011) ont trouvé des précisions globales presque identiques pour les deux équations, et Cioffi et al. (2021) ont rapporté chez les sujets âgés une meilleure précision individuelle pour Harris-Benedict malgré un biais de groupe plus faible pour Mifflin. ([Hasson et al., 2011, DOI 10.1016/j.jsams.2011.02.010](https://pubmed.ncbi.nlm.nih.gov/21458373/), [Cioffi et al., 2021, DOI 10.1016/j.clnu.2020.11.027](https://pubmed.ncbi.nlm.nih.gov/33288302/))

L’ANSES ne hiérarchise d’ailleurs aucune des cinq équations qu’elle examine pour établir ses références de population : Harris-Benedict 1919, Mifflin 1990, Schofield 1985, Müller 2004 et Henry 2005. Choisir Mifflin-St Jeor est donc une **décision pragmatique documentée**, pas l’application d’une formule unique imposée par l’ANSES. ([ANSES, références nutritionnelles 2016, section 3.4](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf))

### 1.4. Limites à conserver dans tout calcul

- La précision individuelle reste imparfaite, y compris dans les études favorables à Mifflin-St Jeor.
- Les personnes âgées, sportives, obèses, atteintes de pathologies ou appartenant à des groupes peu représentés dans les validations peuvent nécessiter une équation spécifique ou une évaluation clinique.
- Lorsqu’une mesure précise est nécessaire, notamment en contexte clinique, la **calorimétrie indirecte** est préférable à une équation prédictive.
- Pour la grossesse, voir la précaution spécifique en section 4.

## 2. Façon de chiffrer le NAP

### 2.1. Définition officielle

L’ANSES définit le NAP comme le rapport entre la dépense énergétique sur 24 heures et le métabolisme de base :

$$NAP = \frac{\text{dépense énergétique sur 24 h}}{\text{métabolisme de base}}$$

L’EFSA définit de façon équivalente le PAL comme le rapport entre la dépense énergétique totale (*total energy expenditure*, TEE) et la DER (*resting energy expenditure*, REE) sur 24 heures :

$$PAL = \frac{TEE}{REE}$$

Le NAP est **sans unité**. Les deux termes du rapport doivent être exprimés dans la même unité d’énergie et sur la même période. Si le dénominateur est une DER prédite par Mifflin-St Jeor plutôt que mesurée, le NAP obtenu reste lui-même approximatif. ([ANSES, 2016, sections 3.3 et 3.4](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf), [EFSA, avis énergie 2013, DOI 10.2903/j.efsa.2013.3005](https://www.efsa.europa.eu/en/efsajournal/pub/3005))

### 2.2. Si une mesure de la dépense totale est disponible

Le calcul le plus direct est :

$$NAP = \frac{TEE\ \text{mesurée sur 24 h}}{REE\ \text{mesurée ou estimée}}$$

La méthode de référence pour mesurer la dépense énergétique totale en conditions de vie habituelle est l’**eau doublement marquée**. L’ANSES cite ainsi les travaux du SACN portant sur 929 adultes en bonne santé. Si seule la TEE est mesurée et que la REE est prédite, il faut signaler que l’erreur de l’équation se répercute dans le NAP calculé.

### 2.3. Si aucune mesure n’est disponible : valeurs PAL de l’EFSA

L’EFSA propose les valeurs suivantes pour refléter approximativement différents modes de vie. Le choix doit porter sur l’activité **habituelle sur 24 heures**, incluant le travail, les déplacements, les tâches domestiques et l’exercice, et non sur une seule séance de sport. ([EFSA, avis énergie 2013](https://www.efsa.europa.eu/en/efsajournal/pub/3005), [EFSA, communiqué du 10 janvier 2013](https://www.efsa.europa.eu/en/press/news/130110))

| PAL/NAP retenu | Mode de vie approximatif selon l’EFSA |
|---:|---|
| **1,4** | Peu actif, sédentaire (*low active*) |
| **1,6** | Modérément actif (*moderately active*) |
| **1,8** | Actif (*active*) |
| **2,0** | Très actif (*very active*) |

Ces valeurs sont des **indications approximatives de modes de vie durables**, pas des mesures individuelles ni des seuils biologiques. Le communiqué EFSA précise également qu’un PAL de **1,60** correspond au mode de vie modérément actif utilisé pour plusieurs de ses valeurs de référence. ([EFSA, communiqué 2013](https://www.efsa.europa.eu/en/press/news/130110))

### 2.4. Repère NAP utilisé par l’ANSES

Pour ses tableaux français de besoins énergétiques médians, l’ANSES utilise un **NAP médian de 1,63**, issu d’une estimation par eau doublement marquée chez 929 adultes en bonne santé. Les 25e et 75e centiles rapportés sont respectivement **1,49 et 1,78**. Ce NAP est appliqué aux estimations du métabolisme de base pour construire des références de population par âge et sexe, avec un IMC de référence de 22 kg/m². ([ANSES, 2016, section 3.4, tableau 3](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf))

**1,63 n’est donc ni un NAP individuel obligatoire ni une cible d’activité physique à atteindre.** Il s’agit d’une médiane de population utilisée pour une simulation de références nutritionnelles.

### 2.5. Approximation à partir d’un journal des activités et des MET

L’ANSES indique que le NAP correspond au MET moyen sur 24 heures. Si l’on dispose d’un journal complet des activités et d’une valeur MET documentée pour chaque activité, une approximation pratique est :

$$NAP \approx \frac{\sum_i MET_i \times t_i}{24}$$

avec $t_i$ en heures et $\sum_i t_i = 24$.

Cette formule est une **approximation de travail**, pas un calculateur officiel validé par l’ANSES ou l’EFSA. Un MET correspond à un équivalent métabolique conventionnel de repos et ne représente pas nécessairement la DER mesurée de la personne. Les erreurs de déclaration, d’intensité et de durée des activités peuvent donc être importantes. ([ANSES, 2016, note de bas de page 3](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf))

## 3. Estimation de la dépense énergétique totale

Lorsque la DER est estimée par Mifflin-St Jeor et que le NAP est choisi ou calculé sur la même base de 24 heures :

$$\text{Dépense énergétique totale} \approx DER_{\text{Mifflin}} \times NAP$$

Pour l’exemple de la femme de 30 ans, 60 kg et 165 cm, dont la DER estimée est de 1 320,25 kcal/j :

| NAP utilisé | Origine du NAP | Dépense totale estimée |
|---:|---|---:|
| 1,40 | Catégorie EFSA, peu active | 1 848 kcal/j |
| 1,60 | Catégorie EFSA, modérément active | 2 112 kcal/j |
| 1,63 | Médiane ANSES, présentée ici pour analyse de sensibilité | 2 152 kcal/j |
| 1,80 | Catégorie EFSA, active | 2 376 kcal/j |
| 2,00 | Catégorie EFSA, très active | 2 641 kcal/j |

Ce tableau montre la **sensibilité du résultat au NAP choisi**. Il ne propose pas cinq objectifs alimentaires. Pour un individu, le point de départ doit être interprété avec son mode de vie habituel, son poids, son objectif et son contexte clinique, puis réévalué si nécessaire.

## 4. Précaution particulière pour une utilisation pendant la grossesse

Les références citées pour Mifflin-St Jeor concernent principalement des adultes non enceintes. Il ne faut donc pas présenter cette équation comme une formule spécifiquement validée pendant la grossesse, ni lui appliquer automatiquement le poids actuel sans discussion.

Pour rester cohérent avec les références EFSA et ANSES, la démarche est de partir du **besoin énergétique d’avant grossesse**, puis d’ajouter la majoration moyenne du trimestre :

$$\text{Besoin pendant la grossesse} \approx DER_{\text{avant}} \times NAP_{\text{habituel}} + \text{Supplément}_{\text{trimestre}}$$

| Trimestre | Majoration moyenne EFSA/ANSES |
|---|---:|
| 1er trimestre | +70 kcal/j |
| 2e trimestre | +260 kcal/j |
| 3e trimestre | +500 kcal/j |

Ces majorations sont déjà exprimées en **kcal/j supplémentaires** : il ne faut pas les multiplier une seconde fois par le NAP. Ce sont des besoins moyens de population à individualiser selon le poids initial, l’activité, la prise de poids et le contexte clinique. ([EFSA, avis énergie 2013](https://www.efsa.europa.eu/en/efsajournal/pub/3005), [EFSA, communiqué 2013](https://www.efsa.europa.eu/en/press/news/130110), [ANSES, avis révisé femmes enceintes et allaitantes, 2019](https://www.anses.fr/fr/content/avis-revise-de-lanses-relatif-lactualisation-des-reperes-alimentaires-du-pnns-femmes))

## 5. Références principales

1. **Mifflin et al., 1990.** Publication originale de l’équation. [PubMed, PMID 2305711, DOI 10.1093/ajcn/51.2.241](https://pubmed.ncbi.nlm.nih.gov/2305711/).
2. **Frankenfield et al., 2005.** Revue systématique de la validité des équations prédictives. [PubMed, PMID 15883556, DOI 10.1016/j.jada.2005.02.005](https://pubmed.ncbi.nlm.nih.gov/15883556/).
3. **Frankenfield, 2013.** Validation chez 337 adultes ambulatoires. [PubMed, PMID 23631843, DOI 10.1016/j.clnu.2013.03.022](https://pubmed.ncbi.nlm.nih.gov/23631843/).
4. **Thom et al., 2020.** Validation spécifiquement féminine. [PubMed, PMID 32595965, DOI 10.1017/jns.2020.11](https://pubmed.ncbi.nlm.nih.gov/32595965/).
5. **EFSA NDA Panel, 2013.** *Scientific Opinion on Dietary Reference Values for energy*. [Avis officiel EFSA, DOI 10.2903/j.efsa.2013.3005](https://www.efsa.europa.eu/en/efsajournal/pub/3005) et [communiqué officiel](https://www.efsa.europa.eu/en/press/news/130110).
6. **EFSA, 2017.** *Dietary Reference Values for nutrients: Summary report*, qui rappelle le calcul TEE = REE × PAL et les valeurs 1,4, 1,6, 1,8 et 2,0. [Rapport officiel PDF, DOI 10.2903/sp.efsa.2017.e15121](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf).
7. **ANSES, décembre 2016.** *Actualisation des repères du PNNS : élaboration des références nutritionnelles*, sections 3.3 et 3.4 pour la définition du NAP, le NAP médian de 1,63 et les équations prédictives. [Rapport officiel PDF](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf).
8. **ANSES, 2019.** *Avis révisé relatif à l’actualisation des repères alimentaires du PNNS : femmes enceintes et allaitantes*. [Page officielle et accès au PDF](https://www.anses.fr/fr/content/avis-revise-de-lanses-relatif-lactualisation-des-reperes-alimentaires-du-pnns-femmes).