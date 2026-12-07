
const roles = [
    "Aspiring IT Professional",
    "Technology Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;

const changingText = document.getElementById("changing-text");

setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;

    changingText.style.opacity = 0;

    setTimeout(() => {
        changingText.textContent = roles[roleIndex];
        changingText.style.opacity = 1;
    }, 300);

}, 2500);


const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const whatsappNumber = "919844824233"; // Replace with your WhatsApp number

    const whatsappMessage =
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Subject: ${subject}\n` +
        `Message: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

});


