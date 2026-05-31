const protocol = window.location.protocol === "https:" ? "wss" : "ws";
const ws = new WebSocket(`${protocol}://${window.location.host}/ws`);

const chatContainer = document.getElementById("chat-container");
const micBtn = document.getElementById('mic-btn');
const voiceBar = document.querySelector('.voice-command-bar');
const statusLeft = document.getElementById("status-left");
const statusRight = document.getElementById("status-right");

const input = document.getElementById("text-input");
const sendBtn = document.getElementById("send-btn");

ws.onopen = () => console.log("Connected");

ws.onmessage = (e) => {
    try {
        const data = JSON.parse(e.data);
        addMessage(data.text, data.type);
    } catch (err) {
        console.error(err);
    }
};

function addMessage(text, type) {
    if (!text) return;

    if (
        type === "user" &&
        chatContainer.lastElementChild &&
        chatContainer.lastElementChild.dataset.text === text
    ) return;

    const div = document.createElement("div");
    div.className = type === "user" ? "user-msg" : "bot-msg";
    div.dataset.text = text;

    if (type === "bot") {
    typeEffect(div, text);
} else {
    div.innerText = text;
}

    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}
    function typeEffect(element, text) {
    let i = 0;
    element.classList.remove('done');
    element.innerText = "";

    const speed = 15; // 🔥 lower = faster (10–20 ideal)

    const interval = setInterval(() => {
        element.innerText = text.substring(0, i);
        i++;

        // Smooth scroll while typing
        chatContainer.scrollTo({
    top: chatContainer.scrollHeight,
    behavior: "auto"
});

        if (i > text.length) {
            clearInterval(interval);
            element.classList.add('done');

            // Optional: render markdown after typing completes
            if (window.marked) {
                element.innerHTML = marked.parse(text);
            }
        }
    }, speed);
}

 function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    ws.send(text);

    input.value = "";
}
sendBtn.onclick = sendMessage;
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});
/* 🎙️ Voice Recognition */
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (Recognition && micBtn) {
    const recognition = new Recognition();
    recognition.lang = 'en-US';

    let isListening = false;

    micBtn.onclick = () => {
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    recognition.onstart = () => {
        isListening = true;
        voiceBar.classList.add("listening");
        statusLeft.innerText = "Listening...";
    };

    recognition.onend = () => {
        isListening = false;
        voiceBar.classList.remove("listening");
        statusLeft.innerText = "Tap to speak";
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        addMessage(transcript, "user");
        ws.send(transcript);
    };

    recognition.onerror = () => {
        statusLeft.innerText = "Error...";
    };
}

/* Quick actions */
window.quickAction = function(type) {
    let query = "";

    if (type === "Summarize") query = "Summarize this.";
    if (type === "Explain further") query = "Explain in detail.";

    if (query) {
        addMessage(query, "user");
        ws.send(query);
    }
};