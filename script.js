// Show sections
function showSection(sectionId) {
  document.querySelectorAll("section").forEach(s => (s.style.display = "none"));
  document.getElementById(sectionId).style.display = "block";
}

// ✅ Multi-question quiz logic
function checkAnswer(qId, selected, correct) {
  const el = document.getElementById(`${qId}-result`);
  if (!el) return;
  if (selected === correct) {
    el.textContent = "✅ Correct!";
    el.style.color = "limegreen";
  } else {
    el.textContent = `❌ Oops! Correct answer: ${correct}`;
    el.style.color = "tomato";
  }
}

// Joke API
async function fetchJoke() {
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    document.getElementById("joke-text").innerHTML =
      data.setup + "<br><b>" + data.punchline + "</b>";
  } catch (e) {
    document.getElementById("joke-text").textContent =
      "Couldn’t reach the joke server. Try the local jokes!";
  }
}

// ✅ Extra local jokes
const localJokes = [
  ["Why don’t programmers like nature?", "It has too many bugs."],
  ["Why did the scarecrow win an award?", "Because he was outstanding in his field."],
  ["What do you call fake spaghetti?", "An impasta."],
  ["Why did the math book look sad?", "Because it had too many problems."],
  ["I told my computer I needed a break.", "It said: 'No problem, I’ll go to sleep.'"],
  ["Why couldn’t the bicycle stand up by itself?", "It was two-tired."],
  ["Why did the coffee file a police report?", "It got mugged."],
  ["What do you call cheese that isn’t yours?", "Nacho cheese."]
];

function randomLocalJoke() {
  const [setup, punch] = localJokes[Math.floor(Math.random() * localJokes.length)];
  document.getElementById("joke-local").innerHTML = setup + "<br><b>" + punch + "</b>";
}

// Login Modal
function openModal() { document.getElementById("authModal").style.display = "flex"; }
function closeModal() { document.getElementById("authModal").style.display = "none"; }
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("login-msg");
  if (user && pass) {
    msg.textContent = "✅ Welcome, " + user + "!";
    msg.style.color = "green";
  } else {
    msg.textContent = "❌ Please enter both fields.";
    msg.style.color = "red";
  }
}

// Theme toggle
function toggleTheme() { document.body.classList.toggle("light-mode"); }

// 🎵 Music Playlist
const songs = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
];
let currentAudio = null;

function playSong(index) {
  if (currentAudio) currentAudio.pause();
  currentAudio = new Audio(songs[index]);
  currentAudio.play();
}

// Default section
window.onload = () => showSection("home");
