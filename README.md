# Ahqaf Ali

A Next.js portfolio with a lightweight homepage and a separate Three.js lab.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://localhost:3000) or [the lab](http://localhost:3000/lab).
Run `npm run build` and then `npm start` to serve a production build.

## Editing

- [Profile and project data](src/lib/data.ts) uses [the supplied profile](aboutme.md) plus the confirmed MineX and WTFBuilds entries. Only include working public links.
- [Homepage](src/app/page.tsx) contains the bio, work, experience, recognition and contact sections. GitHub activity refreshes on demand after 15 minutes. The page uses a [dated snapshot](src/lib/calendar-snapshot.json) when the public calendar is unavailable or has changed format. No token is required.
- [Lab](src/app/lab/viewer.tsx) loads the [Three.js scene](src/app/lab/scene.ts) on demand. The [VTOL and rover models](src/app/lab/models.ts) are illustrative concepts. Link directly to the rover at `/lab?model=minex`.
- [Styles](src/app/globals.css) define the dark and light palettes. The theme choice stays in local storage. Motion respects the visitor’s system preference.

## Shortcuts

Use Command K or Control K to open the command menu. Type `fly` on the homepage for a surprise.

## Media and contact settings

Set CLOUDINARY_URL in the ignored .env.local file using the Cloudinary API key page. Never prefix this variable with NEXT_PUBLIC. Use Node 22 or later and run `npm run media:upload` to populate the portfolio folder without overwriting existing images. Restart the app after changing environment settings. Supply the same server variable on the deployment host.

The page reads public image IDs under `portfolio/` and revalidates after five minutes on request. Use these exact public ID prefixes even if your Media Library has dynamic folders enabled. The existing local assets remain available as fallbacks.

- `portfolio/profile` replaces the portrait.
- `portfolio/experience/<id>` replaces a logo. Existing IDs are prep, wtf, invertis, edu, itech and indi. Cloudinary contextual metadata can override company, role, tag, period, location, note, extra, skills and href. A new entry needs company, role, period, note and skills. Separate skills with “ · ”.
- `portfolio/projects/<id>` replaces an illustration. See src/lib/data.ts for IDs. Context keys are name, description, detail, tools, live and repo. Supply the first four to add an entry. Use an HTTPS live URL and an AhqafCoder repository name.
- `portfolio/gallery/<id>` adds a gallery item. Use the caption context field for its label.

Use lowercase letters, digits and hyphens for IDs. Put only public portfolio images in these folders. BOOKING_URL optionally overrides the 30-minute Cal.com scheduling link. DISCORD_ID is the numeric account ID, otherwise the button copies the handle.
