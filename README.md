# Annuaire Yeeso

Les fiches de l'annuaire publié sur le site de Yeeso. Le site lit ce dépôt à chaque reconstruction : une fiche ajoutée ici apparaît sur le site quelques minutes après sa fusion dans `main`.

## Organisation

```
personnes/       fiches publiées des personnes (un fichier .yml + sa photo)
entreprises/     fiches publiées des entreprises et organisations (+ logo)
a-valider/       (local, ignoré par Git) fiches en attente du consentement
scripts/         vérification automatique des fiches
RGPD.md          données personnelles : ce qui est publié, retrait, effacement
```

## Une fiche

`personnes/houleymatou-balde.yml` :

```yaml
nom: Houleymatou Baldé
metier: Ingénieure études et développement logiciel   # facultatif
ville: Lyon                     # facultatif
# squads: [Animation]           # facultatif : squads dont la personne fait partie
photo: houleymatou-balde.webp   # facultatif, à côté de la fiche, 300 Ko max
# depuis: AAAA                  # facultatif : année d'arrivée chez Yeeso
roles:                          # au moins un, du plus important au moins important
  - role: leader
    detail: Direction
  - role: membre
pourquoi: >-                    # facultatif, publié tel quel
  Quelques phrases.
linkedin: https://www.linkedin.com/in/…   # facultatif
consentement: AAAA-MM-JJ        # obligatoire : date de l'accord écrit
```

Rôles possibles :
- **personnes** : `bureau`, `leader` (Yeeso leader d'une antenne ou d'une squad), `membre`, `soutien` ;
- **entreprises** : `mecene`, `mecene-competences`, `partenaire`, `sponsor`, `donateur`, `hote` (hôte de meetup).

Le `detail` précise le rôle : « Présidente », « Direction », « Antenne Lyon », « Squad Animation »… Le site affiche par exemple « Yeeso leader · Antenne Lyon ».

Aucun autre champ n'est accepté : pas d'email, de téléphone, ni de montant.

## Ajouter, modifier ou retirer une fiche
1. La personne ouvre une issue (« Ajouter ou modifier une fiche » ou « Retirer une fiche »), ou écrit à contact@yeeso.org.
2. Une personne de l'équipe ouvre une PR. La vérification automatique doit passer.
3. Après fusion, le site se reconstruit tout seul.

Une fiche sans consentement n'entre jamais dans ce dépôt public, même en brouillon : on peut la préparer dans un dossier local `a-valider/` (ignoré par Git, vérifié par `npm run validate`), puis la déplacer dans `personnes/` ou `entreprises/` une fois l'accord écrit reçu, en ajoutant sa date.

## Vérifier en local

```sh
npm install
npm run validate
```
