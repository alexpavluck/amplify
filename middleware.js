// Instructor-only area: asks for a password on everything under /course-2/
// until Session 2 goes public, and on the /admin/ page of unpublished links.
// The password lives in the Vercel environment variable INSTRUCTOR_PASSWORD.
// If the variable is not set, nobody gets in. Signing in once sets a cookie
// for 30 days; changing the password signs everyone out.
// To open Session 2 to everyone, remove the /course-2 entries from the
// matcher below (keep /admin protected).
// Note: the GitHub repo is public, so this hides the pages on the website only.

export const config = { matcher: ["/course-2", "/course-2/:path*", "/admin", "/admin/:path*"] };

const COOKIE = "amplify_instructor";
const MAX_AGE = 60 * 60 * 24 * 30;

async function token(password) {
  const data = new TextEncoder().encode("amplify-instructor:" + password);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

function readCookie(request, name) {
  const all = request.headers.get("cookie") || "";
  for (const part of all.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return "";
}

function signInPage(wrong) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Instructor sign-in · AMPLIFY</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4F4F6;color:#0B0F1A;font:400 1.0625rem/1.55 "Instrument Sans",ui-sans-serif,system-ui,sans-serif;padding:1rem}
form{background:#fff;border-radius:16px;padding:2rem;width:100%;max-width:380px;box-shadow:0 20px 40px -24px rgba(11,15,26,.3)}
.logo{font-weight:700;letter-spacing:-.02em;font-size:1.1rem;margin-bottom:1.5rem}.logo span{color:#5EA4DA}
h1{font-size:1.5rem;letter-spacing:-.03em;line-height:1.1;margin:0 0 .35rem;font-weight:600}
p{margin:0 0 1.25rem;color:#4B5163;font-size:.9375rem}
label{display:block;font-weight:600;font-size:.9375rem;margin-bottom:.4rem}
input{width:100%;font:inherit;padding:.75rem .85rem;border:1px solid #BFC3CD;border-radius:6px}
input:focus{outline:2px solid #5EA4DA;outline-offset:1px;border-color:#5EA4DA}
button{margin-top:1rem;width:100%;font:600 1rem/1 inherit;font-family:inherit;background:#0B0F1A;color:#fff;border:0;border-radius:6px;padding:.9rem;cursor:pointer}
button:hover{background:#262C3B}
.err{color:#8B0000;background:#F8E3E3;border-radius:6px;padding:.5rem .7rem;margin:0 0 1rem;font-size:.9rem}
</style></head><body>
<form method="post">
  <div class="logo">A<span>MPL</span>I<span>FY</span></div>
  <h1>Instructor area</h1>
  <p>Enter the instructor password. · Saisissez le mot de passe formateur.</p>
  ${wrong ? '<div class="err" role="alert">Wrong password. · Mot de passe incorrect.</div>' : ""}
  <label for="pw">Password · Mot de passe</label>
  <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
  <button type="submit">Sign in · Se connecter</button>
</form>
</body></html>`;
  return new Response(html, {
    status: 401,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export default async function middleware(request) {
  const expected = process.env.INSTRUCTOR_PASSWORD;
  if (!expected) return signInPage(false);
  const good = await token(expected);

  if (request.method === "POST") {
    let password = "";
    try { password = String((await request.formData()).get("password") || ""); } catch {}
    if (password !== expected) return signInPage(true);
    return new Response(null, {
      status: 303,
      headers: {
        Location: request.url,
        "Set-Cookie": `${COOKIE}=${good}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
        "Cache-Control": "no-store",
      },
    });
  }

  if (readCookie(request, COOKIE) !== good) return signInPage(false);
  // Signed in: carry on to the page.
}
