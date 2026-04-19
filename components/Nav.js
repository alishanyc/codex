import Link from "next/link";

export default function Nav() {
  return (
    <nav className="nav" aria-label="Primary navigation">
      <Link className="brand" href="/">
        <span className="brand-mark">AI</span>
        <span>AI Reps</span>
      </Link>
      <div className="nav-links">
        <Link href="/library">Prompt Library</Link>
        <Link href="/exercises">Exercises</Link>
        <Link href="/coach">Coach</Link>
      </div>
    </nav>
  );
}
