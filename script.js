const messages = [
  "Keep going — you're learning fast! 🚀",
  "Small progress every day 💡",
  "Believe in your journey! ✨",
  "Day 17 and still growing! 🌱",
  "You're becoming a real developer 💻"
];

document.getElementById("changeBtn").addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * messages.length);
  document.getElementById("message").textContent = messages[randomIndex];
});
