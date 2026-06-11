function contacter() {
    alert("Merci de contacter SH FORMAT !");
}

// Message console
console.log("Site SH FORMAT prêt !");

// SLIDESHOW
document.addEventListener('DOMContentLoaded', () => {
    const slideshows = document.querySelectorAll('.slideshow');

    slideshows.forEach(img => {
        const images = img.dataset.images?.split(',') || [];
        let index = 0;

        if (images.length > 0) {
            setInterval(() => {
                index = (index + 1) % images.length;
                img.src = `images/${images[index]}.jpg`;
            }, 4000);
        }
    });
});

// CHATBOT
const chatbotBtn = document.getElementById("chatbot-btn");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotMessages = document.getElementById("chatbot-messages");

const PHONE = "+2290192335657";

// ouvrir
if (chatbotBtn && chatbotWindow) {
    chatbotBtn.addEventListener("click", () => {
        chatbotWindow.style.display = "flex";
    });
}

// fermer
if (chatbotClose && chatbotWindow) {
    chatbotClose.addEventListener("click", () => {
        chatbotWindow.style.display = "none";
    });
}

// ajouter message
function addMessage(text, type) {
    if (!chatbotMessages) return;

    const div = document.createElement("div");
    div.className = type;
    div.textContent = text;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// réponses bot
function getBotResponse(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("bonjour") || msg.includes("salut")) {
        return "Bonjour 👋 Bienvenue chez SH FORMAT ! Comment puis-je vous aider ?";
    }

    if (msg.includes("prix") || msg.includes("tarif")) {
        return `💰 Nos prix varient selon le service. Contactez-nous sur WhatsApp 📱 ${PHONE}`;
    }

    if (msg.includes("windows")) {
        return "💻 Nous installons Windows + pilotes + optimisation complète du PC.";
    }

    if (msg.includes("réparer") || msg.includes("réparation")) {
        return "🔧 Oui 👍 Nous réparons tous types de PC rapidement.";
    }

    if (msg.includes("virus")) {
        return "🛡️ Nous supprimons tous les virus et sécurisons votre ordinateur.";
    }

    if (msg.includes("lent") || msg.includes("ralenti")) {
        return "⚡ Nous pouvons accélérer votre PC et améliorer ses performances.";
    }

    if (msg.includes("contact") || msg.includes("whatsapp")) {
        return `📱 Contactez-nous directement sur WhatsApp : ${PHONE}`;
    }

    return "🙂 Je n'ai pas compris. Contactez-nous sur WhatsApp 📱 " + PHONE;
}

// envoi message
if (chatbotForm) {
    chatbotForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const msg = chatbotInput.value.trim();
        if (!msg) return;

        addMessage(msg, "user-msg");
        chatbotInput.value = "";

        setTimeout(() => {
            addMessage(getBotResponse(msg), "bot-msg");
        }, 700);
    });
}

// FORMULAIRE CONTACT
const form = document.querySelector("#contact-box form");

if (form) {
    form.addEventListener("submit", function () {
        const btn = form.querySelector("button");

        if (btn) {
            btn.textContent = "Envoi...";
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = "Envoyé ✔";
            }, 1500);
        }

        setTimeout(() => {
            const successMsg = document.getElementById("success-msg");
            if (successMsg) {
                successMsg.style.display = "block";
            }
        }, 2000);
    });
}

// POPUP CONTACT
const openContact = document.getElementById("open-contact");
const contactPopup = document.getElementById("contact-popup");
const closeContact = document.getElementById("close-contact");

if (openContact && contactPopup) {
    openContact.addEventListener("click", (e) => {
        e.preventDefault();
        contactPopup.style.display = "flex";
    });
}

if (closeContact && contactPopup) {
    closeContact.addEventListener("click", () => {
        contactPopup.style.display = "none";
    });
}

window.addEventListener("click", (e) => {
    if (e.target === contactPopup) {
        contactPopup.style.display = "none";
    }
});