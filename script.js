// Messages shown when the button is clicked – add or change them freely
const messages = [
  "Hello from Belgium! 🇧🇪",
  "Labdien from Riga! 🇱🇻",
  "Nice to meet you – let's build something great.",
  "Fun fact: Belgium has over 1,000 kinds of beer. 🍺",
  "Ready to turn ideas into business. 🚀"
];

const button = document.getElementById("helloBtn");
const message = document.getElementById("message");
let clicks = 0;

button.addEventListener("click", () => {
  const text = messages[clicks % messages.length];
  clicks++;
  message.classList.remove("show");
  // short delay so the fade-in replays on every click
  setTimeout(() => {
    message.textContent = `${text} (clicks: ${clicks})`;
    message.classList.add("show");
  }, 100);
});
