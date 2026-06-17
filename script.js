/* =========================
SLIDER COVER
========================= */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide(){

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");

}

setInterval(changeSlide, 5000);


/* =========================
BUKA UNDANGAN
========================= */

const openBtn = document.getElementById("openBtn");

const hero = document.querySelector(".hero");

const invitation =
document.getElementById("invitation-content");

const music =
document.getElementById("music");

openBtn.addEventListener("click", () => {

    music.play();

    hero.style.transition =
    "all 1.5s ease";

    hero.style.opacity = "0";

    setTimeout(() => {

        hero.style.display = "none";

        invitation.classList.add(
            "show-content"
        );

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }, 1500);

});


/* =========================
COUNTDOWN
========================= */

const targetDate =
new Date(
"August 07, 2027 08:00:00"
).getTime();

function updateCountdown(){

    const now =
    new Date().getTime();

    const distance =
    targetDate - now;

    const days =
    Math.floor(
        distance /
        (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (distance %
        (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        (distance %
        (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds =
    Math.floor(
        (distance %
        (1000 * 60))
        /
        1000
    );

    document.getElementById("days")
    .innerHTML = days;

    document.getElementById("hours")
    .innerHTML = hours;

    document.getElementById("minutes")
    .innerHTML = minutes;

    document.getElementById("seconds")
    .innerHTML = seconds;

}

updateCountdown();

setInterval(
    updateCountdown,
    1000
);


/* =========================
MUSIC CONTROL
========================= */

const musicBtn =
document.getElementById(
"musicControl"
);

let isPlaying = true;

musicBtn.addEventListener(
"click",

() => {

    if(isPlaying){

        music.pause();

        musicBtn.innerHTML = "🔇";

        isPlaying = false;

    }else{

        music.play();

        musicBtn.innerHTML = "🎵";

        isPlaying = true;

    }

});



/* =========================
BUNGA JATUH
========================= */

function createFlower(){

    const flower =
    document.createElement("div");

    flower.classList.add("flower");

    flower.innerHTML = "🌸";

    flower.style.left =
    Math.random() * 100 + "vw";

    flower.style.animationDuration =
    Math.random() * 5 + 5 + "s";

    flower.style.opacity =
    Math.random();

    flower.style.fontSize =
    Math.random() * 20 + 15 + "px";

    document.body.appendChild(
        flower
    );

    setTimeout(() => {

        flower.remove();

    },10000);

}

setInterval(
    createFlower,
    400
);


/* =========================
ANIMASI SCROLL
========================= */

const cards =
document.querySelectorAll(".card");

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity =
            "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},

{
    threshold:0.2
}

);

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
    "translateY(80px)";

    card.style.transition =
    "all 1s ease";

    observer.observe(card);

});


/* =========================
EFEK KLIK TOMBOL
========================= */

const buttons =
document.querySelectorAll(
"button, .btn-rsvp, .btn-location"
);

buttons.forEach(btn => {

    btn.addEventListener(
    "click",

    function(e){

        const ripple =
        document.createElement(
        "span"
        );

        const rect =
        this.getBoundingClientRect();

        const size =
        Math.max(
            rect.width,
            rect.height
        );

        ripple.style.width =
        size + "px";

        ripple.style.height =
        size + "px";

        ripple.style.left =
        e.clientX -
        rect.left -
        size/2 + "px";

        ripple.style.top =
        e.clientY -
        rect.top -
        size/2 + "px";

        ripple.className =
        "ripple";

        this.appendChild(
        ripple
        );

        setTimeout(() => {

            ripple.remove();

        },600);

    });

});

function sendRSVP(){

let name = document.getElementById("name").value.trim();
let att = document.getElementById("att").value;
let msg = document.getElementById("msg").value.trim();

if(name === ""){
alert("Nama tidak boleh kosong");
return;
}

const btn = document.querySelector(".rsvp-box button");

btn.innerText = "Sending... ✨";
btn.style.transform = "scale(0.98)";

/* effect delay cinematic */
setTimeout(()=>{

let text =
`💍 DISNEY WEDDING RSVP

Nama: ${name}
Kehadiran: ${att}

Pesan:
${msg}`;

let phone = "6282289135631";

window.open(
"https://wa.me/" + phone + "?text=" + encodeURIComponent(text),
"_blank"
);

/* show popup */
document.getElementById("popup").style.display = "flex";

/* reset button */
btn.innerText = "Kirim WhatsApp 💖";
btn.style.transform = "scale(1)";

},800);

}

function closePopup(){
document.getElementById("popup").style.display = "none";
}