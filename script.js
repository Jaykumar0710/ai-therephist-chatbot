function sendMessage() {
    let input = document.getElementById("userInput");
    let msg = input.value.trim();
    if (msg === "") return;

    addMessage(msg, "user");
    input.value = "";

    showTyping(true);

    setTimeout(() => {
        showTyping(false);
        let reply = generateSmartResponse(msg);
        addMessage(reply, "bot");
    }, 1300);
}

function addMessage(text, type) {
    const box = document.getElementById("chatbox");
    let div = document.createElement("div");
    div.classList.add("message", type);
    div.innerText = text;

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function showTyping(state) {
    document.getElementById("typing").classList = state ? "typing" : "typing hidden";
}

function generateSmartResponse(msg) {
    msg = msg.toLowerCase();

    const emotionalPatterns = [
        { keywords: ["sad", "down", "hurt", "empty"], reply: 
            "I’m really sorry you’re feeling this way 💙. Want to talk about what made you feel like this?" },

        { keywords: ["stress", "pressure", "overload"], reply: 
            "It sounds like you’re under a lot of pressure. Let’s break it down together — what’s stressing you the most?" },

        { keywords: ["anxiety", "scared", "fear"], reply: 
            "Anxiety can be overwhelming. Try taking a slow deep breath. I'm right here — what triggered this feeling?" },

        { keywords: ["happy", "good", "great"], reply: 
            "That’s wonderful to hear! It’s great to see you feeling positive today 😊" },

        { keywords: ["alone", "lonely"], reply:
            "You’re not alone. I’m right here with you. Want to share what’s making you feel this way?" },

        { keywords: ["angry", "frustrated", "irritated"], reply: 
            "Anger is a natural emotion. What happened that made you feel this way?" }
    ];

    for (let emo of emotionalPatterns) {
        if (emo.keywords.some(k => msg.includes(k))) {
            return emo.reply;
        }
    }

    // fallback
    return "I hear you. Tell me more, I’m here to understand you 💙";
}
