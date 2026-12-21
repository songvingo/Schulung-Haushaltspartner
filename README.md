# Haushaltspartner Schulung

Statische Webseite (HTML/CSS/JS) mit Anmeldung über Supabase.

- `index.html`, `style.css`, `auth.css` – Oberfläche
- `auth.js` – Anmeldung, Konto, Mitarbeiterverwaltung (nutzt Supabase)
- `app.js` – Schulungsprogramm (die Inhalte selbst liegen geschützt im Supabase-Speicher „inhalte“, nicht hier)
- `config.js` – Supabase-Adresse und öffentlicher Schlüssel (nie den geheimen Schlüssel eintragen!)
- `supabase/setup.sql` – Datenbank (einmalig im SQL Editor ausführen)
- `supabase/functions/admin-users/index.ts` – Edge Function zum Anlegen von Konten
- `CNAME` – Domain (bei Bedarf anlegen)

Personendaten liegen ausschließlich in Supabase (Region Frankfurt), nicht in diesem Repository.
