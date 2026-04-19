const startRep = document.querySelector("#startRep");
const lowEnergy = document.querySelector("#lowEnergy");
const copyPrompt = document.querySelector("#copyPrompt");
const promptBox = document.querySelector("#promptBox");
const steps = document.querySelectorAll(".step");
const winForm = document.querySelector("#winForm");
const winInput = document.querySelector("#winInput");
const confirmation = document.querySelector("#confirmation");

const setButtonText = (button, text) => {
  const original = button.textContent;
  button.textContent = text;
  window.setTimeout(() => {
    button.textContent = original;
  }, 1600);
};

startRep.addEventListener("click", () => {
  document.querySelector(".workout").scrollIntoView({ behavior: "smooth" });
});

lowEnergy.addEventListener("click", () => {
  promptBox.textContent = `Act as my practical assistant. I am tired and short on time.

Read the message below and give me:
1. The one thing I need to do next
2. The deadline, if there is one
3. A short reply I can send

Keep it warm, clear, and under 80 words.`;
  document.querySelector(".workout").scrollIntoView({ behavior: "smooth" });
});

copyPrompt.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptBox.textContent.trim());
    setButtonText(copyPrompt, "Copied");
  } catch {
    setButtonText(copyPrompt, "Select text to copy");
  }
});

steps.forEach((step) => {
  step.addEventListener("click", () => {
    steps.forEach((item) => item.classList.remove("is-active"));
    step.classList.add("is-active");
  });
});

winForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!winInput.value.trim()) {
    confirmation.textContent = "Tiny rep, actual output. Add one thing you finished.";
    return;
  }

  confirmation.textContent = "Logged. +40 XP and one less tab open, emotionally.";
  winInput.value = "";
});
