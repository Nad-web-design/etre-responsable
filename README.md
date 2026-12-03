# Être Responsable — mode d’emploi du blog

Ce guide t’explique comment mettre le blog en ligne (une seule fois), puis comment publier tes articles, **sans rien installer sur ton ordinateur**. Tout se fait dans ton navigateur.

---

## 1. Mettre le blog en ligne (à faire une seule fois, ~20 minutes)

Tout se passe sur **GitHub** (gratuit) : il garde les fichiers de ton blog et les met en ligne grâce à **GitHub Pages**.
Pour la newsletter, tu utiliseras **Brevo** (gratuit aussi).

### Étape A : créer le dépôt GitHub

1. Crée un compte sur **github.com**. Ton nom d’utilisateur (ton « pseudo ») fera partie de l’adresse du blog : choisis-le bien, par exemple `etre-responsable`.
2. En haut à droite, clique sur **+ → New repository**.
3. **Important** : nomme le dépôt exactement `TON-PSEUDO.github.io` (avec ton vrai pseudo, en minuscules).
   Par exemple, si ton pseudo est `etre-responsable`, le dépôt s’appelle `etre-responsable.github.io`, et ton blog sera à l’adresse **https://etre-responsable.github.io**.
   (Avec un autre nom de dépôt, les liens du site ne fonctionneraient pas.)
4. Laisse **Public** coché et clique sur **Create repository**.

### Étape B : envoyer les fichiers

1. Sur la page du dépôt, clique sur le lien **uploading an existing file**.
2. Décompresse le fichier .zip que je t’ai envoyé, ouvre le dossier `etre-responsable`, sélectionne **tout son contenu** (pas le dossier lui-même) et glisse-le dans la page GitHub.
3. Clique sur **Commit changes**.

### Étape C : ajouter le fichier de publication automatique

Ce fichier est dans un dossier « caché » (`.github`) que GitHub ne récupère pas toujours par glisser-déposer. Le plus sûr est de le créer à la main :

1. Sur la page du dépôt, clique sur **Add file → Create new file**.
2. Dans le nom du fichier, tape exactement : `.github/workflows/deploy.yml` (les `/` créent les dossiers tout seuls).
3. Colle ce contenu (c’est le même que dans le fichier `deploy.yml` du zip) :

```yaml
name: Publier le blog

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. Clique sur **Commit changes**.

### Étape D : activer GitHub Pages

1. Dans le dépôt, va dans **Settings → Pages** (menu de gauche).
2. Dans **Build and deployment → Source**, choisis **GitHub Actions**.
3. Va dans l’onglet **Actions** du dépôt : tu vois « Publier le blog » qui tourne. Si rien ne tourne, clique sur « Publier le blog » puis **Run workflow**.
4. Au bout de 1 à 2 minutes, une coche verte apparaît : ton blog est en ligne sur **https://TON-PSEUDO.github.io** 🎉
5. Ouvre le fichier `astro.config.mjs` (icône crayon pour le modifier), remplace `TON-PSEUDO` par ton pseudo, puis **Commit changes**.

Plus tard, tu pourras brancher ton propre nom de domaine (par exemple `etre-responsable.fr`) dans **Settings → Pages → Custom domain**.

### Étape E : brancher la newsletter Brevo

1. Crée un compte gratuit sur **brevo.com**.
2. Va dans **Contacts → Formulaires** et crée un **formulaire d’inscription** (un seul champ : e-mail suffit).
   - Active la **double confirmation** (double opt-in) : c’est la bonne pratique RGPD, l’abonné confirme par e-mail.
   - Dans les réglages de fin, indique comme page de redirection : `https://TON-PSEUDO.github.io/merci/`
3. À la dernière étape (**Partager / Intégrer**), choisis le **code HTML simple**. Dans ce code, repère l’adresse qui suit `action="` : elle commence par `https://` et contient `sibforms.com`.
4. Sur GitHub, ouvre `src/config.ts`, colle cette adresse entre les apostrophes de la ligne `LIEN_FORMULAIRE_BREVO = ''`, puis **Commit changes**.

Tes abonnés arrivent dans **Brevo → Contacts**, et c’est depuis Brevo que tu leur écriras (**Campagnes → Créer une campagne**).
Si tu bloques à cette étape, copie-moi le code HTML que Brevo te donne : je te dirai quoi coller.

---

## 2. Publier un nouvel article (à chaque fois, ~5 minutes)

1. Sur GitHub, ouvre ton dépôt, puis les dossiers **src → content → articles**.
2. Ouvre le fichier `_modele-article.md` et copie tout son contenu.
3. Reviens dans le dossier `articles` et clique sur **Add file → Create new file**.
4. Donne un nom au fichier, **sans espaces ni accents**, terminé par `.md`.
   Exemple : `rse-expliquee-simplement.md`. Ce nom deviendra l’adresse de l’article : `ton-site/articles/rse-expliquee-simplement/`.
5. Colle le modèle, puis remplis le haut du fichier (entre les deux lignes `---`) :
   - `titre` : le titre de l’article, entre guillemets.
   - `description` : une ou deux phrases d’accroche, entre guillemets.
   - `date` : au format `2026-12-03` (année-mois-jour).
   - `categorie` : **Comprendre**, **Agir**, **RSE au travail** ou **Ressentir**, écrit exactement ainsi.
6. Écris ton texte sous la deuxième ligne `---` (le modèle montre comment faire les intertitres, le gras, les citations, les listes…).
7. Clique sur **Commit changes**.

C’est tout ! GitHub reconstruit le site automatiquement : ton article apparaît en ligne 1 à 2 minutes plus tard, à la une de l’accueil, dans la liste des articles et dans sa catégorie.

### Ajouter une image
1. Ouvre le dossier **public → images**, puis **Add file → Upload files** et dépose ton image (nom sans espaces ni accents, ex. `velo-ville.jpg`).
2. Dans ton article, retire le `#` devant les lignes `image` et `imageAlt` et complète-les :
   ```
   image: "/images/velo-ville.jpg"
   imageAlt: "Une personne à vélo dans une rue de ville"
   ```

### Préparer un article sans le publier
Ajoute la ligne `brouillon: true` dans le haut de l’article. Il reste caché tant que cette ligne est là.

### Modifier ou supprimer un article
Ouvre le fichier sur GitHub, clique sur le **crayon** pour le modifier (ou sur **⋯ → Delete file** pour le supprimer), puis **Commit changes**.

---

## 3. Si quelque chose ne marche pas

Si un article n’apparaît pas au bout de quelques minutes, va dans l’onglet **Actions** de ton dépôt GitHub. Une croix rouge signifie qu’il y a une petite erreur dans le fichier ; **l’ancienne version du site reste en ligne**, rien n’est cassé pour tes lecteurs.

Les causes les plus fréquentes :
- une catégorie mal écrite (attention aux majuscules : `Agir`, pas `agir`) ;
- un guillemet oublié autour du titre ou de la description ;
- un guillemet droit `"` à l’intérieur d’un titre déjà entouré de `"` → utilise plutôt les guillemets français « » à l’intérieur ;
- une date mal formatée (il faut `2026-12-03`).

Clique sur la ligne en rouge pour voir le message d’erreur (tu peux me le copier). Corrige le fichier sur GitHub, enregistre, et la publication se relance toute seule.

---

## 4. Où modifier quoi

| Ce que tu veux changer | Fichier à modifier |
|---|---|
| Le texte de la page À propos | `src/pages/a-propos.astro` |
| Les textes de l’accueil | `src/pages/index.astro` |
| Le nom du site, le lien du portfolio, les catégories, le lien Brevo | `src/config.ts` |
| Les couleurs et les polices | `src/styles/global.css` (tout en haut) |

Dans les fichiers `.astro`, ne modifie que le texte visible entre les balises (par exemple entre `<p>` et `</p>`).
