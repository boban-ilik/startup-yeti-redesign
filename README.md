# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## 🌐 Startup Yeti Site

WordPress GraphQL endpoint: https://www.startupyeti.com/graphql

See CLOUDFLARE-SETUP.md for deployment instructions.

## Newsletter signup (Mailchimp, double opt-in)

The signup forms post to `POST /api/newsletter`. That endpoint is the Worker in `worker/index.js`
(`main` in `wrangler.toml`; only `/api/*` reaches it, everything else is served from `dist/`).
It adds the address to Mailchimp with `status: "pending"`, so Mailchimp sends the confirmation
email, and tags it `website-newsletter`. Until both secrets below are set, the endpoint answers
`503 {"success": false, "error": "Newsletter signup is temporarily unavailable."}` and the form
shows that error.

Set the two secrets once (the site owner does this; never commit the values):

```bash
npx wrangler secret put MAILCHIMP_API_KEY
npx wrangler secret put MAILCHIMP_LIST_ID
```

Each command prompts for the value and stores it encrypted on the `startup-yeti-redesign` Worker.
Where to find the values in Mailchimp:

- **MAILCHIMP_API_KEY:** profile icon > Profile > Extras > API keys > Create A Key. The key ends in
  your data center, for example `-us21`; keep that suffix, the Worker uses it to pick the API host.
- **MAILCHIMP_LIST_ID:** Audience > All contacts > Settings > Audience name and defaults >
  "Audience ID" (a short code like `a1b2c3d4e5`).

The `functions/` directory (including `_middleware.js`) is a Cloudflare Pages Functions layout and
does not run on Workers. The older `NEWSLETTER-SETUP.md` and `MAILCHIMP_SETUP.md` describe that Pages setup.
