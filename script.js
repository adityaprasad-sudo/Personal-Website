import { gsap } from "gsap";
function typewriter(element, text, speed, callback) {
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length && element) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            if (callback) callback();
        }
    }, speed);
}
function openclose(hidebtn, openbtn){
    const timothy = gsap.timeline();
    timothy.to(hidebtn, {
        duration: 0.25,
        opacity: 0,
        scale: 0.3,
        ease: "power2.inOut",
    })
    .set(hidebtn, { display: "none" })
    .set(openbtn, { display: "flex" })
    .to(openbtn, {
        duration: 0.25,
        opacity: 1,
        scale: 1,
        ease: "back.out(1.7)",
    });
}

const openbutton = document.querySelector('.open');
const closebutton = document.querySelector('.close');
openbutton.addEventListener('click', () => {
            openclose(openbutton, closebutton);
})
closebutton.addEventListener('click', () => {
            openclose(closebutton, openbutton);
})
const name1 = document.getElementById('name1');
typewriter(texttop, "Hi, I'm ", 100, () => {
    typewriter(name1, "Aditya", 100);
});
gsap.from(".menumobil", {
    duration: 1,
    opacity: 0,
    x: 500,
    ease: "power2.out"
})
const menupcid = document.getElementById('menupcid')
const menuclasses = menupcid.querySelectorAll('.menubtn')
window.addEventListener('pointermove', (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const pageX = event.pageX;
  const pageY = event.pageY;
})

gsap.from('#menupcid .menubtn',{
        duration: 0.5,
       opacity: 0,
    y: -500,
    ease: "power2.out",
    delay: 0.5,
    stagger: {
  each: 0.15,
  from: 'end'
}})
