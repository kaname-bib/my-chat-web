const chatMessages = document.getElementById("chatMessages");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.textContent = (sender === "user" ? "You: " : "Bot: ") + text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  const text = msgInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  msgInput.value = "";

  // 簡単Bot返信
  setTimeout(() => {
    addMessage("「" + text + "」ですね！", "bot");
  }, 500);
});

msgInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendBtn.click();
});
