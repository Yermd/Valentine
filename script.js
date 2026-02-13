const yesButton = document.getElementById("yesButton");
const no = document.getElementById("no");
const questionContainer = document.getElementById("question-container");
const successContainer = document.getElementById("success-container");
const valentineImage = document.getElementById("valentineImage");

yesButton.addEventListener("click", showSuccess);

function showSuccess() {
    questionContainer.classList.add("hidden");
    successContainer.classList.remove("hidden");
    triggerConfetti();
}

function triggerConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

var buttonTexts = [
    "Ты уверена?",
    "Может подумаешь?",
    "Ну пожалуйста",
    "Подумай еще раз",
    "Не делай этого :(",
    "Я буду плакать",
    "Ты разбиваешь мне сердце </3"
];

// Starting image is "https://media.tenor.com/I7kd7vM1s94AAAAi/peach-goma-peach-and-goma.gif"
// Sad images for when No is clicked
var imageSources = [
    "https://media.tenor.com/K2s4r3d8n3kAAAAi/cats-sad.gif",
    "https://media.tenor.com/V7X8gA2qS8wAAAAi/sad-cat.gif",
    "https://media.tenor.com/PUZjC9y2_XkAAAAi/cat-crying.gif",
    "https://media.tenor.com/f2A1y7b8f0AAAAAi/crying-cat.gif"
];

no.addEventListener("click", change);

function change() {
    // Change text
    var randomIndex = Math.floor(Math.random() * buttonTexts.length);
    no.innerText = buttonTexts[randomIndex];

    // Change Image
    var randomImageIndex = Math.floor(Math.random() * imageSources.length);
    valentineImage.src = imageSources[randomImageIndex];

    // Move Button
    // First click sets it to absolute/fixed to allow free movement
    no.style.position = "fixed";

    // Ensure "No" button doesn't go offscreen
    var maxX = window.innerWidth - no.offsetWidth;
    var maxY = window.innerHeight - no.offsetHeight;

    // Safety check if results are negative
    if (maxX < 0) maxX = window.innerWidth / 2;
    if (maxY < 0) maxY = window.innerHeight / 2;

    var i = Math.floor(Math.random() * maxX);
    var j = Math.floor(Math.random() * maxY);

    no.style.left = i + "px";
    no.style.top = j + "px";

    // Grow Yes Button
    var currentFontSize = parseFloat(window.getComputedStyle(yesButton).fontSize);

    var newFontSize = currentFontSize * 1.3; // 30% growth per click
    yesButton.style.fontSize = newFontSize + "px";
    yesButton.style.width = "auto"; // Allow width to grow with text
    yesButton.style.height = "auto"; // Allow height to grow with text
    yesButton.style.padding = "20px 40px"; // Add padding to make it look good
}
