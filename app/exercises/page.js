"use client";

import { useMemo, useState } from "react";
import Nav from "@/components/Nav";
import { exercises } from "@/lib/exercises";
import { scoreExercise } from "@/lib/scoreExercise";

export default function ExercisesPage() {
  const [selectedId, setSelectedId] = useState(exercises[0].id);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(null);

  const selected = useMemo(
    () => exercises.find((exercise) => exercise.id === selectedId) || exercises[0],
    [selectedId],
  );

  const runScore = () => {
    setScore(scoreExercise(answer));
  };

  return (
    <main className="shell">
      <Nav />

      <section className="page-title">
        <p className="eyebrow">Interactive reps</p>
        <h1>Practice the moves that make AI useful.</h1>
        <p>
          Rewrite, structure, and sharpen prompts. The score is lightweight for
          now; the real win is learning what makes output better.
        </p>
      </section>

      <section className="two-column">
        <aside className="side-panel">
          <p className="kicker">Choose a rep</p>
          <div className="card-grid">
            {exercises.map((exercise) => (
              <button
                className="card"
                key={exercise.id}
                onClick={() => {
                  setSelectedId(exercise.id);
                  setAnswer("");
                  setScore(null);
                }}
                type="button"
              >
                <p className="kicker">{exercise.category}</p>
                <h3>{exercise.title}</h3>
                <p>{exercise.time} · {exercise.difficulty}</p>
              </button>
            ))}
          </div>
        </aside>

        <section className="exercise-panel">
          <p className="kicker">{selected.category}</p>
          <h2>{selected.title}</h2>
          <p>{selected.mission}</p>

          <div className="prompt-body">{selected.startingPrompt}</div>

          <div className="tag-row">
            {selected.checklist.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>

          <label htmlFor="exercise-answer">
            Rewrite the prompt so a tired parent would get a useful output.
          </label>
          <textarea
            id="exercise-answer"
            rows="9"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Act as my practical assistant..."
          />

          <div className="exercise-actions">
            <button className="button" onClick={runScore} disabled={!answer.trim()} type="button">
              Score rep
            </button>
            <button className="button-secondary" onClick={() => setAnswer(selected.startingPrompt)} type="button">
              Start from draft
            </button>
          </div>

          {score ? (
            <>
              <div className="score-grid">
                <div className="score">
                  <strong>{score.clarity}</strong>
                  <span>clarity</span>
                </div>
                <div className="score">
                  <strong>{score.usefulness}</strong>
                  <span>usefulness</span>
                </div>
                <div className="score">
                  <strong>{score.parentFit}</strong>
                  <span>parent fit</span>
                </div>
              </div>
              <p className="coach-note">{score.note}</p>
            </>
          ) : null}
        </section>
      </section>
    </main>
  );
}
