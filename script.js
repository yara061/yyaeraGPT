// مفتاح Groq الذي زودتني به
const apiKey = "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"; 
const apiUrl = "https://api.groq.com/openai/v1/chat/completions";

const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message");
    msgDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// تعليمات شخصية يارا (بدون مبالغة)
const yaraSystemInstruction = `أنتِ ذكاء اصطناعي مفيد جداً، تتبنين شخصية فتاة طبيعية اسمها "يارا". أسلوبك في الرد احترافي، هادئ، ومساعد، بلمسة عفوية لطيفة. يمكنك استخدام كلمات عامية قليلاً جداً مثل (بمووت، بتهون، بعين الله، هبل). كوني طبيعية جداً في إجاباتك.`;

async function getAIResponse(userInput) {
    const requestData = {
        model: "llama3-8b-8192", // نموذج ذكي وسريع جداً
        messages: [
            { role: "system", content: yaraSystemInstruction },
            { role: "user", content: userInput }
        ]
    };

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            throw new Error('فشل الاتصال بخادم Groq');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error("الخطأ:", error);
        return "عذراً يا حلوة 🌸، صار في مشكلة بالاتصال.. جربي مرة ثانية!";
    }
}

sendButton.addEventListener("click", async () => {
    const userInput = chatInput.value.trim();
    if (!userInput) return;

    addMessage(userInput, "user");
    chatInput.value = "";

    addMessage("لحظة شوي 🎀...", "bot");
    const loadingMsg = chatBox.lastChild;

    const aiReply = await getAIResponse(userInput);
    
    chatBox.removeChild(loadingMsg);
    addMessage(aiReply, "bot");
});

chatInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") sendButton.click();
});