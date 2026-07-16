const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

const counters = document.querySelectorAll(".counter");


gsap.registerPlugin(ScrollTrigger);


counters.forEach(counter => {

    const target = Number(counter.dataset.value);

    const obj = { value: 0 };


    gsap.to(obj, {

        value: target,

        duration: 2,

        ease: "power2.out",

        scrollTrigger: {
            trigger: counter,
            start: "top 80%",
            once: true
        },

        onUpdate() {
            counter.innerHTML = Math.floor(obj.value) + "+";
        }

    });

});



document.addEventListener("DOMContentLoaded", () => {

    const logo = document.getElementById("logo-text");

    gsap.from(".logo", {
        y: -30,
        opacity: 0,
        duration: .8,
        ease: "power3.out"
    });

    const mm = gsap.matchMedia();

    mm.add({
        desktop: "(min-width: 1025px)",
        tablet: "(min-width: 768px) and (max-width: 1024px)",
        mobile: "(max-width: 425px)"
    }, (context) => {

        const { desktop, tablet, mobile } = context.conditions;

        let finalWidth = "174px";

        if (tablet) finalWidth = "220px";
        if (mobile) finalWidth = "150px";

        gsap.delayedCall(1, () => {

            logo.textContent = "Luiz Oliveira";

            gsap.fromTo(logo,
                {
                    width: "42px",
                    letterSpacing: "4px",
                },
                {
                    width: finalWidth,
                    letterSpacing: "0px",
                    duration: .8,
                    ease: "power3.out"
                }
            );

        });

    });

});

function startMarquee() {

    gsap.killTweensOf(".marquee-track");

    const group = document.querySelector(".marquee-group");

    gsap.to(".marquee-track", {
        x: -group.offsetWidth,
        duration: 20,
        ease: "none",
        repeat: -1
    });

}

startMarquee();

window.addEventListener("resize", startMarquee);