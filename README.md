# Yuletide Wishes

A frontend-only Christmas card creator. No database, backend or API: each card lives inside its own link.

```
https://<your-domain>.vercel.app/card/priya-sharma-8yqqcwmg24?d=<encrypted card>
```

## How it works

- **Generate Card** builds a new link for every card (random id, recipient name as a readable slug). Nothing is overwritten, so a sender can make unlimited cards.
- The message, sender and recipient are encrypted in the browser (AES-GCM, key derived from the recipient's name with PBKDF2) and stored in `?d=`. Only the theme is readable, so the unlock screen matches the card.
- Opening a link shows the unlock screen. The typed name is used to decrypt the card: a correct name unlocks it, a wrong name shows the friendly error.
- After unlocking, the recipient sees "Spread the Christmas Magic!". It opens the creator with their name prefilled as sender.
- The link uses whatever domain it was created on (`window.location.origin`), so there is no hardcoded host.
- `vercel.json` rewrites `/card/*` to `card.html`, so refreshing or opening a card link directly works.

### Security, honestly
With no server, the name check is a friendly gate, not a lock. The link holds the whole card, and the recipient's name is visible in the URL path. Anyone with the link who guesses the name can open it. To hide the name from the link, set `NAME_IN_SLUG = false` in `src/lib/share.ts` (links become `/card/<id>?d=…`). A truly secret card would need a server.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + build to dist/
npm run preview    # serve the production build (card routes included)
```

## Deploy: GitHub + Vercel

1. Create a GitHub repository and push this project:
   ```bash
   git init && git add . && git commit -m "Yuletide Wishes"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. On vercel.com choose **Add New, Project**, import the repository. Vercel detects Vite from `vercel.json`: build command `npm run build`, output directory `dist`. No environment variables are needed.
3. Click **Deploy**. Every push to `main` redeploys automatically.
4. Open the live URL, generate a card and test the link in a private window.

Links need https (Vercel provides it) because the browser's WebCrypto only works on secure origins and localhost.
