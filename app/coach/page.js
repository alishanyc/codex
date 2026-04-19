"use client";

import { useState } from "react";
import Nav from "@/components/Nav";

const starterMessages = [
  {
    role: "assistant",
    content:
      "I’m your AI Reps coach. Give me one annoying task and I’ll help you finish it in 10 minutes or less. Also, I know at least three dad jokes. Ask at your own risk.",
  },
];

const quickPrompts = [
  "Give me a low-energy prompt for dinner planning.",
  "Help me rewrite a school email.",
  "Score this prompt for me.",
  "Tell me a dad joke.",
];

export default function CoachPage() {
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text = input) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await response.json();

      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: data.message || "I got distracted by a calendar invite. Try me again?",
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "The coach tripped over the charging cable. Try again in a second.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="shell">
      <Nav />

      <section className="page-title">
        <p className="eyebrow">AI coach</p>
        <h1>Get one thing done, with tasteful dad humor.</h1>
        <p>
          Ask for a prompt, a rewrite, a plan, a low-energy version, or a joke
          that should probably apologize to the room.
        </p>
      </section>

      <section className="two-column">
        <div className="chat-panel">
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
                {message.content}
              </div>
            ))}
            {loading ? <div className="message assistant">Thinking, but in a practical shoe.</div> : null}
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              rows="4"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Paste a messy task, draft, or prompt..."
            />
            <button className="button" disabled={loading || !input.trim()} type="submit">
              Send to coach
            </button>
          </form>
        </div>

        <aside className="side-panel">
          <p className="kicker">Try this</p>
          <h2>Dad jokes are opt-in, mostly.</h2>
          <p>
            The coach is practical first, lightly funny second. It will nudge
            users toward useful outputs and occasionally invite them to ask for
            a joke when the vibes need emergency childcare.
          </p>
          <div className="quick-prompts">
            {quickPrompts.map((prompt) => (
              <button key={prompt} onClick={() => sendMessage(prompt)} type="button">
                {prompt}
              </button>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
