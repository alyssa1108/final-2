function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "JoashManicum" && pass === "07/10/02") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("app").style.display = "block";

    startMusic();
    startEmojis();
  } else {
    alert("Wrong login 💔");
  }
}

function nextPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* MUSIC */
function startMusic() {
  const frame = document.getElementById("music");
  frame.src += "&autoplay=1";
}

/* FALLING EMOJIS */
function startEmojis() {
  const emojis = ["💚","💛","❤️","✨"];

  setInterval(() => {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 5000);
  }, 200);
}