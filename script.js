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

const texttop = document.getElementById('texttop');
const name1 = document.getElementById('name1');

typewriter(texttop, "Hi, I'm ", 100, () => {
    typewriter(name1, "Aditya", 100);
});