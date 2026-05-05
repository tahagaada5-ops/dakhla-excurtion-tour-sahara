// Header Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Chatbot Logic
const chatbotTrigger = document.getElementById('chatbot-trigger');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotForm = document.getElementById('chatbot-form');
const chatbotMessages = document.getElementById('chatbot-messages');

chatbotTrigger.addEventListener('click', () => {
  chatbotWindow.classList.toggle('active');
});

chatbotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = chatbotForm.querySelector('input');
  const message = input.value.trim();
  
  if (message) {
    // Add user message
    addMessage(message, 'user');
    input.value = '';
    
    // Simulate assistant reply
    setTimeout(() => {
      const reply = getAssistantReply(message);
      addMessage(reply, 'assistant');
    }, 1000);
  }
});

function addMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.style.padding = '10px 15px';
  msgDiv.style.borderRadius = '15px';
  msgDiv.style.marginBottom = '10px';
  msgDiv.style.fontSize = '0.9rem';
  msgDiv.style.maxWidth = '80%';
  msgDiv.style.transition = 'all 0.3s ease';
  
  if (sender === 'user') {
    msgDiv.style.background = 'var(--ocean)';
    msgDiv.style.color = 'white';
    msgDiv.style.alignSelf = 'flex-end';
    msgDiv.style.borderBottomRightRadius = '2px';
    msgDiv.style.marginLeft = 'auto';
  } else {
    msgDiv.style.background = '#f0f0f0';
    msgDiv.style.color = 'var(--text-dark)';
    msgDiv.style.alignSelf = 'flex-start';
    msgDiv.style.borderBottomLeftRadius = '2px';
  }
  
  msgDiv.textContent = text;
  chatbotMessages.appendChild(msgDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getAssistantReply(text) {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('price') || lowerText.includes('cost')) {
    return "Our excursions start from $65. You can see the full pricing in the Excursions section above. Would you like me to help you book one?";
  }
  if (lowerText.includes('book') || lowerText.includes('reservation')) {
    return "I can definitely help with that! You can use the form on the page or click the WhatsApp button for a faster booking experience.";
  }
  return "That sounds wonderful! Dakhla is a magical place. Is there anything specific you'd like to know about our tours?";
}

// Reveal on Scroll
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply reveal animations to sections and cards
document.querySelectorAll('section, .excursion-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  observer.observe(el);
});

// Define the revealed state in CSS via JS (or we could have added it to style.css)
const style = document.createElement('style');
style.textContent = `
  .revealed {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

// Booking Form Simulation
const bookingForm = document.getElementById('booking-form');
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = bookingForm.querySelector('button');
  const originalText = btn.textContent;
  
  btn.textContent = 'Sending...';
  btn.disabled = true;
  
  setTimeout(() => {
    btn.textContent = 'Request Sent!';
    btn.style.backgroundColor = '#28a745';
    bookingForm.reset();
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
});
