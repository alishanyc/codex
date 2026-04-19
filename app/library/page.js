"use client";

import { useMemo, useState } from "react";
import Nav from "@/components/Nav";
import { promptCategories, prompts } from "@/lib/prompts";

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(prompts[0]);
  const [status, setStatus] = useState("");

  const filteredPrompts = useMemo(() => {
    const search = query.trim().toLowerCase();

    return prompts.filter((prompt) => {
      const matchesCategory = category === "All" || prompt.category === category;
      const haystack = [
        prompt.title,
        prompt.category,
        prompt.description,
        prompt.energy,
        prompt.output,
        ...prompt.tags,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!search || haystack.includes(search));
    });
  }, [category, query]);

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(selected.prompt);
    setStatus("Copied. This prompt now has a tote bag and somewhere to be.");
  };

  return (
    <main className="shell">
      <Nav />

      <section className="page-title">
        <p className="eyebrow">Prompt library</p>
        <h1>Find the right prompt for the exact flavor of chaos.</h1>
        <p>
          Search by task, category, energy level, or the thing currently living
          rent-free in your brain.
        </p>
      </section>

      <section className="search-panel" aria-label="Prompt search">
        <div className="filters">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search school email, dinner, review, tired..."
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All</option>
            {promptCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="two-column">
        <div className="card-grid" aria-label="Prompt results">
          {filteredPrompts.map((prompt) => (
            <button
              className="card"
              key={prompt.id}
              onClick={() => {
                setSelected(prompt);
                setStatus("");
              }}
              type="button"
            >
              <p className="kicker">{prompt.category}</p>
              <h3>{prompt.title}</h3>
              <p>{prompt.description}</p>
              <div className="tag-row">
                <span className="tag">{prompt.time}</span>
                <span className="tag">{prompt.energy} energy</span>
                <span className="tag">{prompt.output}</span>
              </div>
            </button>
          ))}
        </div>

        <aside className="side-panel" aria-label="Selected prompt">
          <p className="kicker">{selected.category}</p>
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          <div className="prompt-body">{selected.prompt}</div>
          <div className="tag-row">
            {selected.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <p className="status">{status}</p>
          <button className="button" onClick={copyPrompt} type="button">
            Copy prompt
          </button>
        </aside>
      </section>
    </main>
  );
}
