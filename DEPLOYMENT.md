# Production Deployment

This project requires a Node server in production because the custom DrCreative booking flow uses same-origin `/api/booking/*` routes.

## Build

```sh
npm install
npm run build
```

The production files are created in `dist/`.

## Run

```sh
npm start
```

The default port is `4173`. Set another port if the host requires it:

```sh
PORT=3000 npm start
```

On Windows PowerShell:

```powershell
$env:PORT=3000
npm start
```

## Required Deployment Behavior

- Run `npm run build` before starting the server.
- Run `npm start`, not a static-only file server.
- Keep the Node process available for `/api/booking/context`, `/api/booking/availability`, and `/api/booking/request`.
- Keep `/dist` as a read-only static asset directory.
- Route unknown application URLs to `dist/index.html` for React Router pages such as `/services`, `/about`, and `/children`.

## Environment Variables

No secret is required for the current public DrCreative context/availability integration.

Optional:

```text
PORT=4173
ALLOWED_ORIGINS=https://dr-tharwat-dental.com,https://www.dr-tharwat-dental.com
```

`ALLOWED_ORIGINS` is used as an additional allowlist for the booking proxy. Same-origin requests are accepted automatically.

Do not put DrCreative API secrets or private keys in `VITE_*` variables or browser code.

## Apache/PHP Static Host (Hostinger)

The `dist/` build includes:

- `dist/.htaccess` to route booking API requests and React Router paths.
- `dist/api/booking.php` as the server-side DrCreative booking proxy.

Upload the complete contents of `dist/` directly to `public_html` (or the domain document root). Do not upload only the React assets. The hosting account must have Apache `mod_rewrite` enabled and PHP with the `curl` extension.

The proxy is reached through same-origin `/api/booking/*` URLs, so no API secrets or `VITE_*` booking variables are required.

After deployment, verify:

```text
https://your-domain/api/booking/context
```

A JSON response should be returned. An HTML Hostinger 404 page means the `.htaccess` or `api/booking.php` file was not deployed correctly.

## Static Hosting Warning

Uploading only `dist/` to a static host that does not run PHP or Node will display the website, but the booking API proxy will not run.

Use one of:

- A Node host such as Render, Railway, Azure App Service, VPS, or a similar process host.
- A platform that supports serverless functions, after converting `vite/drcreativeProxy.mjs` into platform functions.
- A container deployment running `npm start`.

## DrCreative Booking Safety

- Context and availability can use real GET requests.
- Do not run live POST testing or submit real patient details.
- The `/api/booking/request` route performs local validation before forwarding.
- Keep production logs free of patient names, phones, and appointment payloads.
