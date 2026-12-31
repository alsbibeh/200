// عناصر الموقع

const welcome = document.getElementById("welcome");
const envelopeScreen = document.getElementById("envelopeScreen");
const messageScreen = document.getElementById("messageScreen");
const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");
const heartButton = document.getElementById("heartButton");
const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const nextButton = document.getElementById("nextButton");
const replayButton = document.getElementById("replayButton");


// النجوم المتحركة

const stars = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    star.style.animationDuration =
        2 + Math.random() * 4 + "s";

    stars.appendChild(star);
}


// القلوب المتطايرة

const heartArea = document.getElementById("floating-hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        12 + Math.random() * 20 + "px";

    heart.style.animationDuration =
        7 + Math.random() * 8 + "s";

    heartArea.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);
}

setInterval(createHeart, 700);


// صوت موسيقي أصلي خفيف عند التفاعل

let audioContext;

function playRomanticSound() {

    try {

        audioContext ??= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const notes = [523.25, 659.25, 783.99];

        notes.forEach((frequency, index) => {

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(
                0.0001,
                audioContext.currentTime + index * 0.18
            );

            gain.gain.exponentialRampToValueAtTime(
                0.045,
                audioContext.currentTime + index * 0.18 + 0.08
            );

            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                audioContext.currentTime + index * 0.18 + 1.2
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start(audioContext.currentTime + index * 0.18);
            oscillator.stop(audioContext.currentTime + index * 0.18 + 1.3);

        });

    } catch (error) {
        console.log("Audio is not available");
    }
}


// الانتقال للشاشة الثانية

function showScreen(screen) {

    welcome.classList.add("hidden");
    envelopeScreen.classList.add("hidden");
    messageScreen.classList.add("hidden");
    finalScreen.classList.add("hidden");

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// فتح المفاجأة

function startSurprise() {

    playRomanticSound();

    showScreen(envelopeScreen);

}

startButton.addEventListener("click", startSurprise);

heartButton.addEventListener("click", startSurprise);


// فتح الظرف

openLetter.addEventListener("click", () => {

    playRomanticSound();

    envelope.classList.add("open");

    openLetter.disabled = true;

    setTimeout(() => {

        showScreen(messageScreen);

    }, 1200);

});


// الانتقال للأمنيات

nextButton.addEventListener("click", () => {

    playRomanticSound();

    showScreen(finalScreen);

    for (let i = 0; i < 25; i++) {

        setTimeout(createHeart, i * 100);

    }

});


// إعادة المفاجأة

replayButton.addEventListener("click", () => {

    envelope.classList.remove("open");

    openLetter.disabled = false;

    showScreen(welcome);

});