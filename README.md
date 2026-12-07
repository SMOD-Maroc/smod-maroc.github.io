# Site web — SMOD (Société Marocaine d'Oncologie Digestive)

Site statique (HTML/CSS/JS, sans framework ni étape de build), prêt pour **GitHub Pages**.

## Structure

```
index.html              Accueil (hero, missions, actualités, domaines, partenaires)
a-propos.html           La société : présentation, bureau, groupes de travail
evenements.html         Congrès national, agenda, pré-inscription, archives
ressources.html         Référentiels, outils RCP, présentations (filtrables)
patients.html           Information grand public, dépistage, signes d'alerte
adhesion.html           Avantages, cotisation, formulaire d'adhésion
contact.html            Coordonnées + formulaire
mentions-legales.html   Mentions légales (loi 09-08)
404.html                Page d'erreur
assets/css/style.css    Styles
assets/js/main.js       En-tête, menu et pied de page COMMUNS + interactions
assets/img/             Logo / favicon / images
```

Pour changer le menu, l'e-mail, le téléphone ou les réseaux sociaux : modifiez uniquement
le haut de `assets/js/main.js` (objets `SITE` et `NAV`).

Tous les éléments à renseigner sont surlignés en jaune `[À compléter]` dans les pages :
`grep -rn "todo" *.html` pour les retrouver.

## Tester en local

```bash
cd /home/othman/site_smod
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

## Mise en ligne sur GitHub Pages

```bash
cd /home/othman/site_smod
git init -b main
git add .
git commit -m "Site SMOD initial"
gh repo create smod-site --public --source=. --push     # ou créer le dépôt sur github.com
gh api -X POST repos/:owner/smod-site/pages -f "source[branch]=main" -f "source[path]=/"
```

Ou via l'interface : *Settings → Pages → Source : Deploy from a branch → main / (root)*.
Le site sera disponible sur `https://<utilisateur>.github.io/smod-site/`.

### Nom de domaine personnalisé (ex. smod.ma)

1. Créer un fichier `CNAME` à la racine contenant `www.smod.ma`.
2. Chez le registrar du domaine :
   - `www` → enregistrement **CNAME** vers `<utilisateur>.github.io`
   - domaine nu → enregistrements **A** vers `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
3. *Settings → Pages* : renseigner le domaine et cocher **Enforce HTTPS**.

## Formulaires

GitHub Pages n'exécute pas de code serveur. Par défaut, les formulaires ouvrent le client
mail du visiteur (mailto). Pour un envoi direct, créez un formulaire gratuit sur
[Formspree](https://formspree.io) et ajoutez à la balise `<form>` :

```html
<form action="https://formspree.io/f/VOTRE_ID" method="POST" ...>
```
