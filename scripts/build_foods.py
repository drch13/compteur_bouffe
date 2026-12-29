#!/usr/bin/env python3
"""Génère src/data/foods.json, l'extrait CIQUAL embarqué dans l'application.

    python scripts/build_foods.py

Sources (téléchargées dans scripts/.cache/ si absentes) :
  - ciqual.json   : Anses, Table de composition nutritionnelle des aliments
                    Ciqual 2025, licence ouverte Etalab 2.0, valeurs pour 100 g.
                    Miroir JSON : https://github.com/ar11tehau/food (data/ciqual.json),
                    généré depuis le XLSX officiel (doi:10.57745/RDMHWY).
  - portions.json : portions habituelles des adultes en France, étude INCA3
                    Anses 2014-2015 (données ouvertes data.gouv.fr), médiane des
                    quantités consommées par prise, en grammes. Même miroir.

Règles de saisie « à l'unité » (poids moyen d'une unité, partie mangée) :
portées depuis server/unites.js du projet ar11tehau/food, licence MIT
(copyright (c) 2026 ar11tehau) — voir THIRD_PARTY_NOTICES.md.

Sortie : src/data/foods.json — un objet par aliment :
  code, nom, groupe, kcal, proteines, eau, calcium (pour 100 g ; null si non
  renseigné), portion (grammes, portion habituelle INCA3), unite (null ou
  {grammes, singulier, pluriel}).
"""
import json
import os
import re
import unicodedata
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'scripts', '.cache')
DEST = os.path.join(ROOT, 'src', 'data', 'foods.json')

MIRROIR = 'https://raw.githubusercontent.com/ar11tehau/food/main/data/'
SOURCES = {'ciqual.json': MIRROIR + 'ciqual.json', 'portions.json': MIRROIR + 'portions.json'}

# Indices des nutriments dans le tableau de valeurs de ciqual.json
# (ordre défini par la clé "nutriments" du fichier source).
IDX_KCAL = 0
IDX_EAU = 1
IDX_PROT = 2
IDX_CALCIUM = 36


def telecharger(nom):
    chemin = os.path.join(CACHE, nom)
    if not os.path.exists(chemin):
        os.makedirs(CACHE, exist_ok=True)
        print('Téléchargement de', nom)
        urllib.request.urlretrieve(SOURCES[nom], chemin)
    return chemin


def norm(s):
    """Minuscules, sans accents, œ→oe, ponctuation → espaces (comme le serveur de référence)."""
    s = (s or '').lower()
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = s.replace('œ', 'oe').replace('æ', 'ae')
    return re.sub(r'[^a-z0-9%]+', ' ', s).strip()


# Poids moyen d'une unité (partie mangée) pour les aliments qui se comptent.
# Porté de server/unites.js (ar11tehau/food, MIT). Première règle qui correspond
# au nom normalisé. [motif, grammes, singulier, pluriel]
REGLES_UNITE = [
    (r'^oeuf jaune (?!.*poudre)', 18, "jaune d'œuf", "jaunes d'œufs"),
    (r'^oeuf blanc (?!.*poudre)', 33, "blanc d'œuf", "blancs d'œufs"),
    (r'^oeuf de caille', 10, 'œuf de caille', 'œufs de caille'),
    (r'^oeuf de cane', 70, 'œuf de cane', 'œufs de cane'),
    (r"^oeuf d oie", 140, "œuf d'oie", "œufs d'oie"),
    (r'^oeuf de dinde', 80, 'œuf de dinde', 'œufs de dinde'),
    (r'^oeuf (cru|dur|poche|a la coque|au plat|brouille)', 50, 'œuf', 'œufs'),
    (r'^omelette (?!norvegienne)|^tortilla espagnole', 55, 'œuf', 'œufs'),
    (r'^pomme (?!de terre)(?!.*(sec|seche|sirop|compote|jus|puree|cuite|au four))', 150, 'pomme', 'pommes'),
    (r'^poire (?!.*(sec|seche|sirop|jus|cuite|helene))', 150, 'poire', 'poires'),
    (r'^banane (?!plantain)(?!.*(sec|seche|cuite|prelevee))', 120, 'banane', 'bananes'),
    (r'^orange (?!.*(jus|confite|zeste))', 150, 'orange', 'oranges'),
    (r'^(clementine|mandarine)', 60, 'clémentine', 'clémentines'),
    (r'^kiwi (?!.*sec)', 75, 'kiwi', 'kiwis'),
    (r'^peche (?!.*(sec|seche|sirop|melba))', 130, 'pêche', 'pêches'),
    (r'^nectarine', 130, 'nectarine', 'nectarines'),
    (r'^abricot (denoyaute cru|chair et peau sans noyau cru)', 40, 'abricot', 'abricots'),
    (r'^abricot denoyaute sec', 8, 'abricot sec', 'abricots secs'),
    (r'^prune (sans noyau|violette)', 35, 'prune', 'prunes'),
    (r'^prune (mirabelle)', 12, 'mirabelle', 'mirabelles'),
    (r'^prune reine claude', 25, 'reine-claude', 'reines-claudes'),
    (r'^pruneau sans noyau sec', 8, 'pruneau', 'pruneaux'),
    (r'^figue crue', 50, 'figue', 'figues'),
    (r'^figue seche', 20, 'figue sèche', 'figues sèches'),
    (r'^datte (?!du desert).*seche', 8, 'datte', 'dattes'),
    (r'^avocat .*cru', 140, 'avocat', 'avocats'),
    (r'^(yaourt|yaourt ou lait fermente)', 125, 'pot', 'pots'),
    (r'^fromage frais type petit suisse', 60, 'petit-suisse', 'petits-suisses'),
    (r'^fromage blanc fondu en portion', 20, 'portion', 'portions'),
    (r'^croissant aux amandes', 90, 'croissant', 'croissants'),
    (r'^croissant', 55, 'croissant', 'croissants'),
    (r'^pain au chocolat', 65, 'pain au chocolat', 'pains au chocolat'),
    (r'^pain aux raisins', 90, 'pain aux raisins', 'pains aux raisins'),
    (r'^chausson aux pommes', 100, 'chausson', 'chaussons'),
    (r'^pain de mie', 25, 'tranche', 'tranches'),
    (r'^biscotte', 9, 'biscotte', 'biscottes'),
    (r'^jambon cuit', 45, 'tranche', 'tranches'),
    (r'^saucisse de strasbourg', 35, 'saucisse', 'saucisses'),
    (r'^chipolata', 50, 'chipolata', 'chipolatas'),
    (r'^merguez', 50, 'merguez', 'merguez'),
    (r'^boeuf steak hache .*cru', 100, 'steak haché', 'steaks hachés'),
    (r'^boeuf steak hache', 75, 'steak haché', 'steaks hachés'),
    (r'^chocolat (noir|au lait|blanc) .*tablette', 5, 'carré', 'carrés'),
]
REGLES_COMPILEES = [(re.compile(m), g, s, p) for m, g, s, p in REGLES_UNITE]


def unite_pour(nom_normalise):
    for motif, grammes, singulier, pluriel in REGLES_COMPILEES:
        if motif.search(nom_normalise):
            return {'grammes': grammes, 'singulier': singulier, 'pluriel': pluriel}
    return None


def nombre(v):
    """Valeur CIQUAL → float ; 'tr' (traces) → 0 ; '<x' → x/2 ; null → None."""
    if v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v)
    if v == 'tr':
        return 0.0
    if isinstance(v, str) and v.startswith('<'):
        return float(v[1:]) / 2
    return None


def main():
    ciqual = json.load(open(telecharger('ciqual.json'), encoding='utf-8'))
    portions = json.load(open(telecharger('portions.json'), encoding='utf-8'))['portions']
    groupes = ciqual['groupes']
    clefs = ciqual['nutriments']
    assert clefs[IDX_KCAL] == 'kcal' and clefs[IDX_EAU] == 'eau' \
        and clefs[IDX_PROT] == 'prot' and clefs[IDX_CALCIUM] == 'calcium', \
        'Ordre des nutriments inattendu : vérifier la version du fichier source'

    aliments = []
    sans_groupe = 0
    for entree in ciqual['aliments']:
        code, nom, grp, ssgrp, sssgrp, _sci, vals = entree
        # Nom du groupe le plus précis disponible
        groupe = None
        for code_groupe in (sssgrp, ssgrp, grp):
            if code_groupe and code_groupe in groupes:
                groupe = groupes[code_groupe]
                break
        if groupe is None:
            sans_groupe += 1
        nom_norm = norm(nom)
        portion = portions.get(str(code))
        aliments.append({
            'code': code,
            'nom': nom,
            'groupe': groupe,
            'kcal': nombre(vals[IDX_KCAL]),
            'proteines': nombre(vals[IDX_PROT]),
            'eau': nombre(vals[IDX_EAU]),
            'calcium': nombre(vals[IDX_CALCIUM]),
            'portion': portion[0] if portion else None,
            'unite': unite_pour(nom_norm),
            '_tri': nom_norm,
        })

    aliments.sort(key=lambda a: a['_tri'])
    for a in aliments:
        del a['_tri']

    sortie = {
        'source': ('Anses, Table CIQUAL 2025 (licence ouverte Etalab 2.0), valeurs pour 100 g ; '
                   'portions : étude INCA3 Anses 2014-2015 ; règles d\'unités : ar11tehau/food (MIT)'),
        'aliments': aliments,
    }
    os.makedirs(os.path.dirname(DEST), exist_ok=True)
    # Écriture multi-lignes (un aliment par ligne) : facilite la lecture par
    # morceaux et les diffs git. Reste un JSON valide, identique à la lecture.
    with open(DEST, 'w', encoding='utf-8', newline='\n') as f:
        f.write('{"source":' + json.dumps(sortie['source'], ensure_ascii=False) + ',"aliments":[\n')
        f.write(',\n'.join(json.dumps(a, ensure_ascii=False, separators=(',', ':')) for a in aliments))
        f.write('\n]}')
    taille = os.path.getsize(DEST) // 1024
    avec_unite = sum(1 for a in aliments if a['unite'])
    print(f'{len(aliments)} aliments ({avec_unite} avec unité, {sans_groupe} sans groupe) '
          f'→ {os.path.relpath(DEST, ROOT)} ({taille} Ko)')


if __name__ == '__main__':
    main()
