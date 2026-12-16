# The Sync Manifesto

Stay in sync without syncing. A way of working for product teams where AI agents do most of the building and humans own direction, decisions and results.

Why "Sync": humans and AI work in sync, as one system, while review and improvement happen async, in parallel, so building never stops.

This repository holds the website that explains the framework: the principles, how they depend on each other, the reference implementation, and a case explorer for testing the framework against real situations.

## Structure

- `index.html`: overview
- `principles.html`: interactive map of the principles and how they depend on each other
- `how-it-works.html`: the feature lifecycle, delivered and closed, the two lanes, building blocks
- `roles.html`: who owns what
- `cases.html`: worked cases with the gaps they expose, plus a checklist for your own case
- `landscape.html`: how this compares to other approaches
- `assets/data.js`: all framework content in one place (principles, dependencies, cases, checklist, landscape)
- `assets/site.js`: shared header and footer
- `assets/style.css`: styles

## Editing

Almost all content lives in `assets/data.js`. To rename the framework, change `SITE.name` there.

## Running it

It is a plain static site with no build step. Open `index.html` in a browser to view it locally.

## Hosting with a password (Cloudflare Pages)

`functions/_middleware.js` asks for a username and password before any page is shown. It only runs on Cloudflare Pages.

1. In Cloudflare, go to Workers & Pages, create a Pages project, and connect this GitHub repository. Build command: none. Output directory: `/`.
2. In the project's Settings, Variables and Secrets, add `SITE_PASSWORD` (as a secret) and optionally `SITE_USER` (default: `sync`).
3. Redeploy, then open the `*.pages.dev` address and log in.
4. To use your own domain, add a custom domain such as `sync.muditac.com` under Custom domains, and add the CNAME record Cloudflare shows at your domain's DNS provider.
