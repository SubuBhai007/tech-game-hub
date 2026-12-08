# Tech & Game Hub — Free launch guide

This is a responsive technology and gaming news website with a Firebase-powered admin login, article publishing, category filters, article pages and delete controls.

## Files
- `index.html` — website layout
- `style.css` — dark black + red responsive design
- `app.js` — Firebase authentication and Firestore publishing
- `firestore.rules` — security rules template

## Important: how publishing works
The website is a static frontend. Firebase provides the backend:
- Firebase Authentication: admin email/password login
- Cloud Firestore: stores articles
- GitHub Pages: free website hosting

The Firebase browser config is not a password. Security comes from Firebase Authentication and Firestore Security Rules. Never put a service-account key or private server secret in this website.

## Step 1 — Create a Firebase project (free Spark plan)
1. Open https://console.firebase.google.com/ and create a project named `tech-game-hub`.
2. Add a Web App in Project Overview. Copy the Firebase configuration.
3. Open `app.js` and replace all `YOUR_...` placeholders in `firebaseConfig`.
4. In Firebase Authentication → Sign-in method, enable **Email/Password**.
5. In Authentication → Users, add your administrator email and a strong password.
6. In Project settings → General, find the app's config if needed.

## Step 2 — Create the Firestore database
1. Open Firestore Database → Create database.
2. Choose production mode.
3. Select a nearby region. Firestore database location cannot easily be changed later.
4. Open the Rules tab and publish the contents of `firestore.rules`.
5. In Authentication → Users, copy your administrator user's **UID**.
6. Replace `REPLACE_WITH_ADMIN_UID` in `firestore.rules` with that exact UID, then publish the rules again.

## Step 3 — Publish free with GitHub Pages
1. Create/sign in to https://github.com/.
2. Create a public repository named `tech-game-hub` (GitHub Pages is free for public repositories on GitHub Free).
3. Upload `index.html`, `style.css`, and `app.js` to the repository root. You may also upload `firestore.rules` and this README.
4. Open repository Settings → Pages.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for the deployment. Your site URL will be similar to `https://YOUR-GITHUB-USERNAME.github.io/tech-game-hub/`.

## Step 4 — Test admin publishing
1. Visit your published website.
2. Select Admin Login and sign in using the Firebase admin account.
3. Publish a test article with a headline, category and full article.
4. Open the homepage in another browser/private window to confirm public article reading works.
5. Test delete only with a sample article.

## Security and practical notes
- Firestore rules allow anyone to read published articles, but only the single administrator UID to create or delete articles.
- The login form is not a substitute for Firestore rules. The rules are the actual access control.
- Do not use `allow read, write: if true` in production.
- Firebase Spark has no-cost usage quotas and limits; check current Firebase pricing/limits before high traffic or heavy image storage.
- Cover images are entered as public image URLs. This starter does not upload image files. Use images you own, have permission to use, or that are licensed for reuse. Do not hotlink images from other news publishers.
- Articles are not automatically imported from other news sites. Write original summaries and reporting, verify facts, and cite/link sources. Do not copy full articles.
- The sample cards shown before the first article is published are demo placeholders; they are replaced when your first Firestore articles are available.
- Add your own contact/about/privacy pages before monetization or collecting visitor information.
- A custom domain such as `.com` is optional and usually costs money; the GitHub Pages subdomain is free.

## Firestore rules template
See `firestore.rules`. Replace the placeholder UID before publishing rules.
