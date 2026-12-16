// Password protection for Cloudflare Pages.
// Set SITE_PASSWORD (and optionally SITE_USER, default "sync") as environment
// variables in the Cloudflare Pages project settings. Browsers then ask for a
// username and password before showing any page.
export async function onRequest({ request, env, next }) {
  const user = env.SITE_USER || "sync";
  const pass = env.SITE_PASSWORD;
  if (!pass) {
    return new Response("Password protection is not configured yet.", { status: 503 });
  }
  const expected = "Basic " + btoa(user + ":" + pass);
  const given = request.headers.get("Authorization") || "";
  if (given.length === expected.length && given === expected) {
    return next();
  }
  return new Response("Password required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Sync manifesto", charset="UTF-8"' }
  });
}
