const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// Auto-reply responses based on keywords
const autoReplies = {
    greetings: [
        "Hello! How can I assist you?",
        "Hi there! What can I help you with?",
        "Hey! Nice to chat with you!"
    ],
    help: [
        "I'm here to help! What do you need assistance with?",
        "Sure, I'd be happy to help. What's your question?",
        "I can help you with that. Tell me more!"
    ],
    goodbye: [
        "Goodbye! Have a great day!",
        "See you later! Take care!",
        "Bye! Feel free to come back anytime!"
    ],
    default: [
        "That's interesting! Tell me more.",
        "I understand. How can I help you further?",
        "Thanks for sharing that. What else would you like to know?",
        "Got it! Is there anything specific you'd like to ask?",
        "I see. Let me know if you need any assistance!"
    ]
};

// Function to get current time
function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
}

// Function to add message to chat
function addMessage(text, isSent = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isSent ? 'sent' : 'received'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    p.textContent = text;
    
    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = getCurrentTime();
    
    contentDiv.appendChild(p);
    contentDiv.appendChild(timeSpan);
    messageDiv.appendChild(contentDiv);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message received';
    typingDiv.id = 'typing-indicator';
    
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'typing-indicator';
    indicatorDiv.innerHTML = '<span></span><span></span><span></span>';
    
    typingDiv.appendChild(indicatorDiv);
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Function to generate auto-reply
function generateReply(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for greetings
    if (lowerMessage.match(/\b(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/)) {
        return autoReplies.greetings[Math.floor(Math.random() * autoReplies.greetings.length)];
    }
    
    // Check for help requests
    if (lowerMessage.match(/\b(help|assist|support|need help|can you help)\b/)) {
        return autoReplies.help[Math.floor(Math.random() * autoReplies.help.length)];
    }
    
    // Check for goodbye
    if (lowerMessage.match(/\b(bye|goodbye|see you|farewell|later|cya)\b/)) {
        return autoReplies.goodbye[Math.floor(Math.random() * autoReplies.goodbye.length)];
    }
    
    // Check for questions
    if (lowerMessage.includes('?')) {
        return "That's a great question! Let me think about that...";
    }
    
    // Default response
    return autoReplies.default[Math.floor(Math.random() * autoReplies.default.length)];
}

// Function to send message
function sendMessage() {
    const message = messageInput.value.trim();
    
    if (message === '') {
        return;
    }
    
    // Add user message
    addMessage(message, true);
    messageInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate and send reply after a short delay
    setTimeout(() => {
        removeTypingIndicator();
        const reply = generateReply(message);
        addMessage(reply, false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Focus input on load
messageInput.focus();

