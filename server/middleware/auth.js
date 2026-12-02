// Two small middleware functions that read the JWT from the "Authorization: Bearer <token>" header.
import jwt from "jsonwebtoken";

function readToken(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET); // { id, username, iat, exp }
  } catch {
    return null;
  }
}

// Blocks the request unless the user is logged in.
export function requireAuth(req, res, next) {
  const payload = readToken(req);
  if (!payload) return res.status(401).json({ error: "Please log in." });
  req.user = payload;
  next();
}

// Lets everyone through, but attaches req.user if a valid token was sent.
export function optionalAuth(req, _res, next) {
  req.user = readToken(req);
  next();
}
