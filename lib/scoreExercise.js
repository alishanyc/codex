export function scoreExercise(answer) {
  const text = answer.toLowerCase();
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;

  const checks = {
    role: /act as|you are|as my/.test(text),
    context: /context|details|situation|family|kid|work|school|constraints/.test(text),
    format: /return|format|table|list|bullets|include/.test(text),
    tone: /tone|warm|direct|concise|kind|clear/.test(text),
    specificity: wordCount >= 35,
  };

  const total = Object.values(checks).filter(Boolean).length;
  const clarity = Math.min(100, 45 + total * 11);
  const usefulness = Math.min(100, 40 + total * 12);
  const parentFit = Math.min(100, 35 + (checks.context ? 22 : 0) + (checks.tone ? 18 : 0) + (checks.format ? 15 : 0));

  const missing = Object.entries(checks)
    .filter(([, passed]) => !passed)
    .map(([name]) => name);

  return {
    clarity,
    usefulness,
    parentFit,
    note:
      missing.length === 0
        ? "Strong rep. You gave the AI a job, context, shape, and tone. That prompt has shoes on and knows where it is going."
        : `Good start. Add ${missing.slice(0, 2).join(" and ")} to make the output more useful before the group chat starts doing interpretive dance.`,
  };
}
