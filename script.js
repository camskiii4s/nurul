/* ==========================================
   DOM READY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();

    initAOS();

    initLightbox();

    initSmoothScroll();

    initCounter();

    initMusic();

    initModal();

});


/* ==========================================
   LOADER
========================================== */

function initLoader() {

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 1800);

    });

}


/* ==========================================
   AOS
========================================== */

function initAOS() {

    AOS.init({

        duration: 900,

        once: true,

        easing: "ease-in-out"

    });

}


/* ==========================================
   GLIGHTBOX
========================================== */

function initLightbox() {

    GLightbox({

        selector: ".glightbox"

    });

}


/* ==========================================
   SMOOTH SCROLL
========================================== */

function initSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

}


/* ==========================================
   RELATIONSHIP COUNTER
========================================== */

/*
GANTI TANGGAL JADIAN DI SINI
*/

const startDate = new Date("2024-01-01 00:00:00");

function initCounter(){

    updateCounter();

    setInterval(updateCounter,1000);

}

function updateCounter(){

    const now = new Date();

    let diff = now - startDate;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const totalDays = Math.floor(diff / day);

    const years = Math.floor(totalDays / 365);

    const months = Math.floor((totalDays % 365) / 30);

    const days = Math.floor((totalDays % 365) % 30);

    const hours = now.getHours();

    const minutes = now.getMinutes();

    const seconds = now.getSeconds();

    setValue("years", years);
    setValue("months", months);
    setValue("days", days);
    setValue("hours", hours);
    setValue("minutes", minutes);
    setValue("seconds", seconds);

}

function setValue(id,value){

    const el=document.getElementById(id);

    if(el){

        el.innerText=value;

    }

}


/* ==========================================
   MUSIC PLAYER
========================================== */

function initMusic(){

    const music=document.getElementById("bgMusic");

    const button=document.getElementById("musicBtn");

    if(!music || !button) return;

    music.volume=0.5;

    button.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            button.innerHTML="⏸";

        }

        else{

            music.pause();

            button.innerHTML="🎵";

        }

    });

}


/* ==========================================
   LOVE MODAL
========================================== */

function initModal(){

    const modal=document.getElementById("loveModal");

    const btn=document.getElementById("loveBtn");

    const close=document.querySelector(".close");

    if(btn){

        btn.onclick=function(){

            modal.style.display="flex";

        }

    }

    if(close){

        close.onclick=function(){

            modal.style.display="none";

        }

    }

    window.onclick=function(e){

        if(e.target===modal){

            modal.style.display="none";

        }

    }

}


/* ==========================================
   ESC CLOSE
========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        const modal=document.getElementById("loveModal");

        if(modal){

            modal.style.display="none";

        }

    }

});


/* ==========================================
   HERO FADE
========================================== */

window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    if(!hero) return;

    let value=window.scrollY;

    hero.style.opacity=1-(value/900);

});


/* ==========================================
   GALLERY HOVER
========================================== */

document.querySelectorAll(".gallery img").forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.05)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});


/* ==========================================
   CONSOLE
========================================== */

console.log("❤️ Birthday Website Ready");