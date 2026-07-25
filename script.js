const loading = document.getElementById("loading");

const intro = document.getElementById("intro");
const question = document.getElementById("question");
const calendarPage = document.getElementById("calendarPage");
const finalPage = document.getElementById("finalPage");

const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const dateBtn = document.getElementById("dateBtn");

const music = document.getElementById("music");

const noTexts = [
    "NO 🙈",
    "Are you sure? 🥺",
    "Really? 😭",
    "Please? 💗",
    "Think again 🥹",
    "Last chance 😔",
    "Just press YES 😂"
];

let noCount = 0;


// Loading

setTimeout(() => {

    loading.style.display = "none";
    intro.classList.remove("hidden");

}, 1800);


// Continue button

continueBtn.onclick = () => {

    intro.classList.add("hidden");
    question.classList.remove("hidden");

};


// NO button escape

function moveNo(){

    const x = Math.random() * 220 - 100;
    const y = Math.random() * 100 - 50;

    noBtn.style.transform =
    `translate(${x}px, ${y}px)`;

    if(noCount < noTexts.length - 1){

        noCount++;
        noBtn.innerText = noTexts[noCount];

    }

}


noBtn.addEventListener("mouseenter", moveNo);

noBtn.addEventListener("touchstart", (e)=>{

    e.preventDefault();
    moveNo();

});


// YES button

yesBtn.onclick = () => {

    question.classList.add("hidden");

    calendarPage.classList.remove("hidden");

};


// Choose August 10

dateBtn.onclick = () => {


    calendarPage.classList.add("hidden");

    finalPage.classList.remove("hidden");


    if(music){

        music.play().catch(()=>{});

    }


    confetti({

        particleCount:250,
        spread:180,
        origin:{
            y:.6
        }

    });


    setInterval(createHeart,250);


};



// Hearts animation

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML =
    Math.random() > .5 ? "💖" : "🌸";


    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.top="100vh";
    heart.style.fontSize=
    (20+Math.random()*20)+"px";

    heart.style.transition=
    "4s linear";

    heart.style.zIndex="999";


    document.body.appendChild(heart);


    setTimeout(()=>{

        heart.style.top="-100px";
        heart.style.opacity="0";

    },50);


    setTimeout(()=>{

        heart.remove();

    },4000);


}
