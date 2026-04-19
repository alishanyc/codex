import Link from "next/link";
import Nav from "@/components/Nav";
import { prompts } from "@/lib/prompts";
import { exercises } from "@/lib/exercises";

export default function HomePage() {
  const featuredPrompts = prompts.slice(0, 3);

  return (
    <main className="shell">
      <Nav />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AI training for modern parents</p>
          <h1>Learn AI in 10 minutes by fixing one real thing.</h1>
          <p>
            Daily AI reps, working-parent prompts, cohort energy, and a coach
            with just enough dad humor to make the school-email industrial
            complex survivable.
          </p>
          <div className="actions">
            <Link className="button" href="/coach">
              Ask the coach
            </Link>
            <Link className="button-secondary" href="/library">
              Browse prompts
            </Link>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
          alt="Parent working at a laptop with a notebook and coffee"
        />
      </section>

      <section className="metrics" aria-label="Prototype metrics">
        <article className="metric">
          <strong>8</strong>
          <span>starter prompts</span>
        </article>
        <article className="metric">
          <strong>3</strong>
          <span>interactive reps</span>
        </article>
        <article className="metric">
          <strong>10m</strong>
          <span>daily training promise</span>
        </article>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="kicker">Prompt library</p>
          <h2>Working-parent prompts, searchable by chaos type.</h2>
          <p>
            School admin, meal planning, performance reviews, weekend logistics,
            difficult messages, and low-energy mode.
          </p>
        </div>
        <div className="card-grid">
          {featuredPrompts.map((prompt) => (
            <article className="card" key={prompt.id}>
              <p className="kicker">{prompt.category}</p>
              <h3>{prompt.title}</h3>
              <p>{prompt.description}</p>
              <div className="tag-row">
                <span className="tag">{prompt.time}</span>
                <span className="tag">{prompt.energy} energy</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="kicker">Interactive exercises</p>
          <h2>Train the skill, not just the vibe.</h2>
          <p>
            Reps teach parents to write better prompts, improve tone, extract
            actions, and spot when AI is making confident soup.
          </p>
        </div>
        <div className="card-grid">
          {exercises.map((exercise) => (
            <article className="card" key={exercise.id}>
              <p className="kicker">{exercise.category}</p>
              <h3>{exercise.title}</h3>
              <p>{exercise.mission}</p>
              <div className="tag-row">
                <span className="tag">{exercise.time}</span>
                <span className="tag">{exercise.difficulty}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
