// Verifica el login de Google en el servidor y devuelve la data solo a los mails permitidos.
const CLIENT_ID = "112449805552-6iklfm8vuaiadr1uhjsaubicda23h6t2.apps.googleusercontent.com";
const ALLOWED = ["ignaciolozano97@gmail.com", "andres.benvs@gmail.com"];

// ===== PONÉ LA DATA ACÁ (HTML) =====
const DATA = `
  <p>(contenido)</p>
`;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Sin login" });
  try {
    const r = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(token));
    const t = await r.json();
    const email = (t.email || "").toLowerCase();
    if (!r.ok || t.aud !== CLIENT_ID || t.email_verified !== "true" || !ALLOWED.includes(email))
      return res.status(403).json({ error: `${email || "Esa cuenta"} no tiene acceso.` });
    return res.json({ email, name: t.given_name || "", isNacho: email === ALLOWED[0], html: DATA });
  } catch (e) {
    return res.status(500).json({ error: "Error verificando el login" });
  }
}
