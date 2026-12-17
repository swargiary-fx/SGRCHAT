
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.querySelector(".chat-messages");

if (messageForm && messageInput && chatMessages) {

  messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const messageText = messageInput.value.trim();

    if (!messageText) return;

    // Create message bubble
    const message = document.createElement("div");
    message.className = "message sent";

    // Message text
    const text = document.createTextNode(messageText);
    message.appendChild(text);

    // Message time
    const time = document.createElement("span");
    time.className = "message-time";

    time.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    }) + " ✓";

    message.appendChild(time);

    // Display message
    chatMessages.appendChild(message);

    // Clear input
    messageInput.value = "";

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });

}
