// Edge Function "admin-users": legt Mitarbeiterkonten an, setzt Passwörter neu, löscht Konten.
// Läuft bei Supabase mit dem geheimen Schlüssel (steht nur dort, nie im Webseiten-Code).
// Nur Personen mit profiles.is_admin = true dürfen sie benutzen.
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  // 1) Wer ruft auf?
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return json({ error: "Nicht angemeldet." }, 401);
  const caller = createClient(url, anon, { global: { headers: { Authorization: auth } } });
  const { data: u, error: uerr } = await caller.auth.getUser();
  if (uerr || !u?.user) return json({ error: "Nicht angemeldet." }, 401);

  // 2) Ist die Person Admin?
  const admin = createClient(url, service, { auth: { persistSession: false } });
  const { data: prof } = await admin.from("profiles").select("is_admin").eq("id", u.user.id).maybeSingle();
  if (!prof?.is_admin) return json({ error: "Dafür fehlt die Berechtigung." }, 403);

  let b: Record<string, string>;
  try { b = await req.json(); } catch { return json({ error: "Ungültige Anfrage." }, 400); }
  const pwOk = (p: unknown) => typeof p === "string" && p.length >= 10 && p.length <= 72;

  // 3) Aktion ausführen
  if (b.action === "create") {
    const name = String(b.name ?? "").trim().slice(0, 120);
    const email = String(b.email ?? "").trim().toLowerCase();
    if (name.length < 2) return json({ error: "Bitte gib den Namen ein." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Die E-Mail-Adresse ist ungültig." }, 400);
    if (!pwOk(b.password)) return json({ error: "Das Passwort braucht mindestens 10 Zeichen." }, 400);
    const { data, error } = await admin.auth.admin.createUser({
      email, password: b.password, email_confirm: true,
      user_metadata: { name, must_change: true },
    });
    if (error) {
      const dup = /already|registered|exists/i.test(error.message);
      return json({ error: dup ? "Diese E-Mail-Adresse hat schon ein Konto." : error.message }, dup ? 409 : 400);
    }
    return json({ ok: true, id: data.user?.id });
  }

  if (b.action === "reset") {
    if (!b.user_id) return json({ error: "Person fehlt." }, 400);
    if (!pwOk(b.password)) return json({ error: "Das Passwort braucht mindestens 10 Zeichen." }, 400);
    const { data: cur, error: gerr } = await admin.auth.admin.getUserById(b.user_id);
    if (gerr || !cur?.user) return json({ error: "Person nicht gefunden." }, 404);
    const { error } = await admin.auth.admin.updateUserById(b.user_id, {
      password: b.password,
      user_metadata: { ...(cur.user.user_metadata ?? {}), must_change: true },
    });
    if (error) return json({ error: error.message }, 400);
    return json({ ok: true });
  }

  if (b.action === "delete") {
    if (!b.user_id) return json({ error: "Person fehlt." }, 400);
    if (b.user_id === u.user.id) return json({ error: "Du kannst dein eigenes Konto hier nicht löschen." }, 400);
    const { error } = await admin.auth.admin.deleteUser(b.user_id);
    if (error) return json({ error: error.message }, 400);
    return json({ ok: true });
  }

  return json({ error: "Unbekannte Aktion." }, 400);
});
