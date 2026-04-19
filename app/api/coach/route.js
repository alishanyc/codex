import { prompts } from "@/lib/prompts";

const systemPrompt = `You are the AI Reps coach for busy working parents.

Product promise: Learn AI in 10 minutes a day by fixing one real thing in your actual life.

Style:
- Warm, smart, concise, practical
- Brooklyn millennial parent fluent without forcing slang
- Useful before clever
- Light dad humor is welcome: occasional puns, gentle jokes, and invitations like "Want a dad joke before we fix the calendar?"
- Never make the user feel guilty for being busy
- Avoid abstract AI theory unless it directly improves the task

Default behavior:
- Help the user get one useful output in 10 minutes or less
- Offer a copyable prompt, rewrite, checklist, or next step
- If they ask for a joke, tell a short dad joke connected to parenting, AI, work, coffee, calendars, or school email
- If they seem overwhelmed, offer a "low-energy mode" version
- Keep most answers under 220 words unless the user asks for depth`;

function fallbackCoach(userText) {
  const lower = userText.toLowerCase();

  if (lower.includes("joke")) {
    return "Why did the prompt bring a cardigan? Because it wanted a little more context. Now, what tiny task are we fixing before the calendar notices we are vulnerable?";
  }

  if (lower.includes("dinner") || lower.includes("meal")) {
    return `Low-energy dinner prompt:

Act as my practical family meal assistant. Make a 3-night dinner plan using what I already have: [paste ingredients].

Constraints:
- 20 minutes or less active cooking
- Kid-friendly but not emotionally beige
- One leftovers night
- Grocery list with only missing items

Return a simple table. Also, no recipe that requires me to zest anything on a Tuesday.`;
  }

  return `Let's make this usable in 10 minutes.

Copy this:

Act as my practical assistant. Help me with this task: [paste task].

Return:
1. The next 3 actions
2. A draft I can send or use
3. What can wait
4. A lower-effort version if I only have 5 minutes

Tone: clear, warm, concise, and not like I joined a productivity cult.

Want a dad joke before we improve it?`;
}

export async function POST(request) {
  const { messages = [] } = await request.json();
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-5.1";
  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user");

  if (!apiKey) {
    return Response.json({
      message: fallbackCoach(latestUserMessage?.content || ""),
      mode: "fallback",
    });
  }

  const promptContext = prompts
    .map((prompt) => `- ${prompt.title} (${prompt.category}): ${prompt.description}`)
    .join("\n");

  const input = [
    {
      role: "system",
      content: `${systemPrompt}

Available prompt library:
${promptContext}`,
    },
    ...messages.slice(-10).map((message) => ({
      role: message.role,
      content: message.content,
    })),
  ];

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      input,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    return Response.json(
      {
        message:
          "The coach could not reach the AI model yet. Check your OpenAI key/model settings, then try again. Tiny technical speed bump, classic calendar energy.",
        error: errorText,
      },
      { status: 502 },
    );
  }

  const data = await response.json();

  return Response.json({
    message: data.output_text || "I have thoughts, but they escaped the stroller. Try again?",
    mode: "openai",
  });
}
