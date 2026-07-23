/* ==========================================
   DOM ELEMENTS
========================================== */

const loginPage = document.getElementById("loginPage");
const birthdayPage = document.getElementById("birthdayPage");
const albumPage = document.getElementById("albumPage");

const username = document.getElementById("username");
const password = document.getElementById("password");
const error = document.getElementById("error");

const loginBtn = document.getElementById("loginBtn");
const surpriseBtn = document.getElementById("surpriseBtn");

const audio = document.getElementById("audio");

const slideImage = document.getElementById("slideImage");
const counter = document.getElementById("counter");
const thumbs = document.querySelectorAll(".thumb");

/* ==========================================
   IMAGE LIST
========================================== */

const images = [
    "v1.jpeg",
    "v2.jpeg",
    "v3.jpeg",
    "v4.jpeg",
    "v5.jpeg",
    "v6.jpeg",
    "v7.jpeg",
    "v8.jpeg",
    "v9.jpeg",
    "v10.jpg"
];

let current = 0;

/* ==========================================
   PAGE CHANGE
========================================== */

function showPage(page){

    document.querySelectorAll(".page").forEach(function(p){
        p.classList.remove("active");
    });

    page.classList.add("active");

}

/* ==========================================
   LOGIN
========================================== */

loginBtn.addEventListener("click", function(){

    // Sirf empty fields check honge

    if(username.value.trim() === "" || password.value.trim() === ""){

        error.innerHTML = "🤍 Please fill all fields.";
        return;

    }

    error.innerHTML = "";

    showPage(birthdayPage);

});

/* ==========================================
   PAGE 2 → PAGE 3
========================================== */

surpriseBtn.addEventListener("click", function(){

    showPage(albumPage);

    if(audio){
        audio.play().catch(function(){});
    }

    if(typeof confettiBurst === "function"){
        confettiBurst();
    }

});

/* ==========================================
   SHOW SLIDE
========================================== */

function showSlide(index){

    current = index;

    if(current >= images.length){
        current = 0;
    }

    if(current < 0){
        current = images.length - 1;
    }

    slideImage.style.opacity = "0";

    setTimeout(function(){

        slideImage.src = images[current];

        counter.innerHTML = (current + 1) + " / " + images.length;

        slideImage.style.opacity = "1";

        thumbs.forEach(function(thumb, i){

            thumb.classList.remove("active");

            if(i === current){
                thumb.classList.add("active");
            }

        });

    },300);

}

/* ==========================================
   NEXT SLIDE
========================================== */

function nextSlide(){

    current++;

    if(current >= images.length){
        current = 0;
    }

    showSlide(current);

}

/* ==========================================
   PREVIOUS SLIDE
========================================== */

function prevSlide(){

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    showSlide(current);

}

/* ==========================================
   AUTO SLIDESHOW
========================================== */

setInterval(function(){

    nextSlide();

},3000);

/* ==========================================
   THUMBNAIL CLICK
========================================== */

thumbs.forEach(function(thumb,index){

    thumb.addEventListener("click",function(){

        showSlide(index);

    });

});

/* ==========================================
   FIRST IMAGE
========================================== */

window.addEventListener("load",function(){

    showSlide(0);

    if(audio){
        audio.volume = 1;
    }

});

/* ==========================================
   FLOATING HEARTS
========================================== */

const heartContainer = document.querySelector(".heart-container");

function createHeart() {

    if (!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "🤍";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 400);

/* ==========================================
   FLOATING PARTICLES
========================================== */

const particleContainer = document.getElementById("particles");

function createParticle() {

    if (!particleContainer) return;

    const particle = document.createElement("span");

    particle.style.position = "absolute";
    particle.style.width = "5px";
    particle.style.height = "5px";
    particle.style.borderRadius = "50%";
    particle.style.background = "#ffffff";

    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.top = window.innerHeight + "px";

    particle.animate(
        [
            {
                transform: "translateY(0)",
                opacity: 0
            },
            {
                opacity: 1
            },
            {
                transform: "translateY(-110vh)",
                opacity: 0
            }
        ],
        {
            duration: 6000 + Math.random() * 3000,
            easing: "linear"
        }
    );

    particleContainer.appendChild(particle);

    setTimeout(function () {
        particle.remove();
    }, 9000);

}

setInterval(createParticle, 250);

/* ==========================================
   CONFETTI
========================================== */

const confettiContainer =
document.getElementById("confetti-container");

function confettiBurst() {

    if (!confettiContainer) return;

    const colors = [
        "#ff4d8d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#ffffff",
        "#c77dff"
    ];

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.width = "8px";
        piece.style.height = "8px";

        piece.style.left = Math.random() * window.innerWidth + "px";
        piece.style.top = "-20px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.pointerEvents = "none";

        piece.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)"
                },
                {
                    transform:
                        `translate(${Math.random() * 250 - 125}px,
                        ${window.innerHeight + 100}px)
                        rotate(${Math.random() * 720}deg)`
                }
            ],
            {
                duration: 3000 + Math.random() * 2000,
                easing: "ease-out"
            }
        );

        confettiContainer.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 5000);

    }

}

/* ==========================================
   AUDIO LOOP
========================================== */

if (audio) {

    audio.addEventListener("ended", function () {

        audio.currentTime = 0;
        audio.play();

    });

}

/* ==========================================
   KEYBOARD CONTROLS
========================================== */

document.addEventListener("keydown", function (e) {

    if (e.code === "Space") {

        e.preventDefault();

        if (audio) {

            if (audio.paused) {
                audio.play();
            } else {
                audio.pause();
            }

        }

    }

    if (e.code === "ArrowRight") {
        nextSlide();
    }

    if (e.code === "ArrowLeft") {
        prevSlide();
    }

});

console.log("🎂 Birthday Surprise Website Loaded Successfully!");