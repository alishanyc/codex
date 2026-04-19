export const exercises = [
  {
    id: "prompt-upgrade",
    title: "Prompt Upgrade",
    category: "Prompt Skill",
    time: "6 min",
    difficulty: "Beginner",
    mission: "Rewrite a vague prompt so AI has role, context, output format, and tone.",
    startingPrompt: "Help me with dinner this week.",
    checklist: ["Role", "Context", "Constraints", "Output format", "Tone"],
  },
  {
    id: "tone-fix",
    title: "Rewrite This So I Do Not Sound Annoyed",
    category: "Difficult Messages",
    time: "5 min",
    difficulty: "Beginner",
    mission: "Turn a prickly draft into something warm, direct, and useful.",
    startingPrompt: "I already said I cannot make that time. Please stop moving the meeting.",
    checklist: ["Clear ask", "Warm tone", "No over-apology", "Next step"],
  },
  {
    id: "school-thread-actions",
    title: "School Thread Action Extractor",
    category: "School & Admin",
    time: "8 min",
    difficulty: "Intermediate",
    mission: "Build a prompt that extracts actions, deadlines, and who owns what.",
    startingPrompt:
      "Summarize this class email thread and tell me what I have to do.",
    checklist: ["Actions", "Deadlines", "Owners", "Reply draft", "Urgency"],
  },
];
