export const promptCategories = [
  "Work",
  "School & Admin",
  "Home Ops",
  "Meal Planning",
  "Calendar Chaos",
  "Career Growth",
  "Difficult Messages",
  "Kids & Activities",
  "Weekend Planning",
  "Low-Energy Mode",
];

export const prompts = [
  {
    id: "school-email-triage",
    title: "School Email Triage",
    category: "School & Admin",
    energy: "Low",
    time: "5 min",
    output: "Action list + reply draft",
    description: "Turn a long school thread into deadlines, actions, and one calm reply.",
    tags: ["school", "email", "deadline", "reply"],
    prompt: `Act as my practical assistant. Summarize the messages below into:
1. What needs action
2. What can wait
3. Any deadlines
4. Suggested replies
5. A 3-item priority list

Keep it concise, warm, and parent-friendly.`,
  },
  {
    id: "slack-reply-not-dead-inside",
    title: "Slack Reply That Sounds Alive",
    category: "Work",
    energy: "Low",
    time: "3 min",
    output: "Work message",
    description: "Rewrite a quick work reply so it sounds competent, clear, and human.",
    tags: ["slack", "work", "tone", "reply"],
    prompt: `Rewrite the message below so it sounds clear, warm, and competent.

Constraints:
- Keep it under 90 words
- Do not over-apologize
- Make the next step obvious
- Keep my tone direct but kind

Message: [paste draft]`,
  },
  {
    id: "meal-plan-three-stores",
    title: "Meal Plan For Three-Store People",
    category: "Meal Planning",
    energy: "Medium",
    time: "8 min",
    output: "Meal plan + grocery list",
    description: "Create a realistic weeknight meal plan from actual constraints.",
    tags: ["meal plan", "groceries", "weeknight", "family"],
    prompt: `Create a realistic 5-night meal plan for my family.

Constraints:
- Adults: [number]
- Kids: [number and ages]
- Dietary limits: [list]
- Nights with no time: [list]
- Leftovers are welcome
- Avoid recipes with more than 25 minutes of active cooking

Return:
1. Meal plan
2. Grocery list by section
3. Prep I can do in 20 minutes on Sunday
4. One backup dinner for when the day falls apart`,
  },
  {
    id: "camp-comparison",
    title: "Camp Comparison Without Spreadsheet Shame",
    category: "School & Admin",
    energy: "Medium",
    time: "10 min",
    output: "Decision table",
    description: "Compare camp options by logistics, cost, values, and calendar fit.",
    tags: ["camp", "decision", "summer", "cost"],
    prompt: `Help me compare these camp options in a decision table.

Use these criteria:
- Dates and hours
- Cost
- Commute difficulty
- Kid fit
- Backup care needed
- Parent admin burden
- Overall recommendation

Then give me the top 2 choices and explain the tradeoffs like a practical friend.`,
  },
  {
    id: "teacher-email-boundaries",
    title: "Gentle But Firm Teacher Email",
    category: "Difficult Messages",
    energy: "Medium",
    time: "7 min",
    output: "Email draft",
    description: "Draft a clear teacher email that stays warm without becoming mush.",
    tags: ["teacher", "school", "email", "boundary"],
    prompt: `Draft an email to my child's teacher.

Goal: [what I need]
Context: [what happened]
Tone: warm, respectful, clear, and firm

Keep it under 180 words. Include:
1. A brief appreciation
2. The concern or request
3. One specific next step
4. A closing that keeps the relationship positive`,
  },
  {
    id: "performance-review-brag-sheet",
    title: "Performance Review Brag Sheet",
    category: "Career Growth",
    energy: "High",
    time: "10 min",
    output: "Review bullets",
    description: "Turn messy accomplishments into performance-review-ready evidence.",
    tags: ["career", "review", "promotion", "work"],
    prompt: `Turn my messy work notes into strong performance review bullets.

For each bullet, include:
1. What I did
2. Why it mattered
3. The impact
4. Any measurable result

Tone: confident, specific, not cringe.

Notes: [paste notes]`,
  },
  {
    id: "weekend-plan-not-400",
    title: "Weekend Plan That Is Not $400",
    category: "Weekend Planning",
    energy: "Low",
    time: "6 min",
    output: "Weekend itinerary",
    description: "Plan a weekend that feels intentional without becoming a project.",
    tags: ["weekend", "kids", "activities", "budget"],
    prompt: `Plan a low-stress weekend for our family.

Details:
- Neighborhood: [location]
- Kids' ages: [ages]
- Budget: [amount]
- Weather: [forecast]
- Energy level: [low, medium, ambitious]

Return a loose itinerary with one anchor activity per day, food ideas, backup options, and what to pack.`,
  },
  {
    id: "low-energy-one-next-step",
    title: "I Am Tired, Give Me One Next Step",
    category: "Low-Energy Mode",
    energy: "Very low",
    time: "2 min",
    output: "Single next action",
    description: "For when the day has become soup and you need one next move.",
    tags: ["tired", "overwhelmed", "next step", "simple"],
    prompt: `Act as my practical assistant. I am tired and short on time.

Read the situation below and give me:
1. The one thing I need to do next
2. What can wait
3. A short script or message if needed

Keep it kind, concise, and under 100 words.

Situation: [paste situation]`,
  },
];
