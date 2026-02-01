// typing effect
const text = `Hey My dear Cutie... 💕
This Galentine I want to confess something serious...
It is that..
I love you so much Shambhavi 🌻👀`;

let i = 0;
const speed = 40;
const typeText = document.getElementById("typeText");

function typeEffect() {
  if (i < text.length) {
    typeText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, speed);
  }
}
typeEffect();

// page transitions
function goToPage2() {
  document.getElementById("page1").classList.add("hidden");
  document.getElementById("page2").classList.remove("hidden");
}

// naughty no button
function moveNo() {
  const noBtn = document.getElementById("noBtn");
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// yes clicked
function yesClicked() {
  document.getElementById("page2").classList.add("hidden");
  document.getElementById("page3").classList.remove("hidden");

  document.getElementById("bgMusic").pause();
  document.getElementById("finalMusic").play();
}

// floating hearts
const hearts = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 400);