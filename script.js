const loading = document.getElementById("loading");
const intro = document.getElementById("intro");
const question = document.getElementById("question");
const success = document.getElementById("success");

const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const music = document.getElementById("music");

const noTexts = [
    "NO 🙈",
    "Are you sure? 🥺",
    "Really? 😭",
    "Please? 💗",
    "Think again 🥹",
    "Last chance 😔",
    "Fine... press YES 😂"
];

let noCount = 0;

setTimeout(() => {
    loading.style.display = "none";
    intro.classList.remove("hidden");
}, 1800);

continueBtn.onclick = () => {
    intro.classList.add("hidden");
    question.classList.remove("hidden");
};

function moveNoButton() {

    const card = document.querySelector("#question .card");

    const maxX = card.clientWidth - noBtn.offsetWidth - 40;
    const maxY = 120;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.style.transform = `scale(${1 - Math.min(noCount * 0.05, 0.4)})`;

    if (noCount < noTexts.length - 1) {
        noCount++;
        noBtn.innerText = noTexts[noCount];
    }
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
});

yesBtn.onclick = () => {

    question.classList.add("hidden");
    success.classList.remove("hidden");

    if (music) {
        music.play().catch(() => {});
    }

    confetti({
        particleCount: 220,
        spread: 180,
        origin: { y: 0.6 }
    });

    setInterval(createHeart, 250);
};

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = Math.random() > 0.5 ? "💖" : "🌸";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 4s linear";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.top = "-100px";
        heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}
