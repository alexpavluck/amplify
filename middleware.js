// Instructor-only preview: asks for a password on everything under /course-2/
// until Session 2 goes public, and on the /admin/ page of unpublished links.
// The password lives in the Vercel environment
// variable INSTRUCTOR_PASSWORD (any username works). If the variable is not
// set, nobody gets in. To open Session 2 to everyone, remove the /course-2
// entries from the matcher below (keep /admin protected).
// Note: the GitHub repo is public, so this hides the pages on the website only.

export const config = { matcher: ["/course-2", "/course-2/:path*", "/admin", "/admin/:path*"] };

function deny() {
  return new Response("Instructor preview: please sign in.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="AMPLIFY instructors", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export default function middleware(request) {
  const expected = process.env.INSTRUCTOR_PASSWORD;
  if (!expected) return deny();
  const header = request.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme !== "Basic" || !encoded) return deny();
  let decoded = "";
  try { decoded = new TextDecoder().decode(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))); } catch { return deny(); }
  const password = decoded.slice(decoded.indexOf(":") + 1);
  if (password !== expected) return deny();
  // Signed in: carry on to the page.
}
