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

// Click the profile photo to see it bigger
const photoBtn = document.getElementById("photoBtn");
const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightboxClose");

function openPhoto() {
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  lightboxClose.focus();
}

function closePhoto() {
  lightbox.hidden = true;
  document.body.classList.remove("no-scroll");
  photoBtn.focus();
}

photoBtn.addEventListener("click", openPhoto);
lightboxClose.addEventListener("click", closePhoto);
// clicking anywhere outside the photo also closes it
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closePhoto();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closePhoto();
});
