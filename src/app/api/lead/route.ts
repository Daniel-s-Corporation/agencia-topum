// Receives contact requests from the site. There is no CRM or e-mail wired up yet:
// leads are only written to the server log. Connect a destination here (WhatsApp,
// e-mail, CRM, spreadsheet) before relying on it.

type Lead = Record<string, string | string[] | undefined>;

const MAX_FIELD = 2000;

export async function POST(request: Request) {
  let body: Lead;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const instagram = typeof body.instagram === "string" ? body.instagram.trim() : "";
  if (!name || !instagram) {
    return Response.json({ ok: false, error: "missing-fields" }, { status: 422 });
  }

  const lead = Object.fromEntries(
    Object.entries(body).map(([k, v]) => [
      k,
      Array.isArray(v) ? v.map((s) => String(s).slice(0, 80)) : String(v ?? "").slice(0, MAX_FIELD),
    ]),
  );
  console.log("[lead]", new Date().toISOString(), JSON.stringify(lead));
  return Response.json({ ok: true });
}
