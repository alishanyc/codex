export async function POST(request) {
  const body = await request.json();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return Response.json({
      saved: false,
      message: "Supabase is not configured yet. Win accepted locally.",
    });
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/wins`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      title: body.title || "AI Rep Win",
      description: body.description || "",
      category: body.category || "General",
      minutes_saved: body.minutesSaved || null,
    }),
  });

  if (!response.ok) {
    return Response.json(
      {
        saved: false,
        message: "Supabase rejected the win. Check table schema and RLS settings.",
        error: await response.text(),
      },
      { status: 502 },
    );
  }

  return Response.json({ saved: true, win: await response.json() });
}
