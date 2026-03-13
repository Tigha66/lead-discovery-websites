// DFW HVAC Solutions - Chat Widget
// Floating lead capture and demo chat interface

(function() {
    // Widget Configuration
    const config = {
        businessName: 'DFW HVAC Solutions',
        phone: '(817) 555-0445',
        primaryColor: '#1E40AF',
        secondaryColor: '#EA580C',
        position: 'bottom-right',
        delay: 2000 // Show after 2 seconds
    };

    // Chat State
    let isOpen = false;
    let currentStep = 0;
    let leadData = {};

    // Chat Flow Steps
    const chatFlow = [
        {
            id: 'greeting',
            message: "Hi there! 👋 Welcome to DFW HVAC Solutions. How can we help you today?",
            quickReplies: [
                { text: "AC Not Working", value: "ac_issue" },
                { text: "Heating Issue", value: "heating_issue" },
                { text: "Schedule Service", value: "schedule" },
                { text: "Get a Quote", value: "quote" }
            ]
        },
        {
            id: 'ac_issue',
            message: "Sorry to hear your AC isn't working! Is this an emergency? (No AC in extreme heat)",
            quickReplies: [
                { text: "Yes, Emergency!", value: "emergency" },
                { text: "No, can wait", value: "non_emergency" }
            ]
        },
        {
            id: 'heating_issue',
            message: "Heating problems are no fun! Is your furnace completely down or just not working properly?",
            quickReplies: [
                { text: "Completely Down", value: "emergency" },
                { text: "Not Working Right", value: "non_emergency" }
            ]
        },
        {
            id: 'emergency',
            message: "🚨 We offer 24/7 emergency service with NO extra charge! Let's get you taken care of ASAP. What's your name?",
            type: 'input',
            field: 'name',
            required: true
        },
        {
            id: 'non_emergency',
            message: "Great! We can schedule a convenient time for you. What's your name?",
            type: 'input',
            field: 'name',
            required: true
        },
        {
            id: 'schedule',
            message: "Perfect! We'd love to help. What's your name?",
            type: 'input',
            field: 'name',
            required: true
        },
        {
            id: 'quote',
            message: "We provide free in-home estimates! What's your name?",
            type: 'input',
            field: 'name',
            required: true
        },
        {
            id: 'get_name',
            message: "Nice to meet you, {name}! What's the best phone number to reach you?",
            type: 'input',
            field: 'phone',
            required: true
        },
        {
            id: 'get_email',
            message: "Thanks! And your email address?",
            type: 'input',
            field: 'email',
            required: false
        },
        {
            id: 'get_zip',
            message: "What's your ZIP code?",
            type: 'input',
            field: 'zip',
            required: true
        },
        {
            id: 'get_service',
            message: "What service do you need?",
            type: 'select',
            field: 'service',
            options: [
                "AC Repair",
                "AC Installation",
                "Heating Repair",
                "Heating Installation",
                "Maintenance",
                "Commercial HVAC",
                "Emergency Service",
                "Other"
            ],
            required: true
        },
        {
            id: 'get_urgency',
            message: "How urgent is this?",
            type: 'select',
            field: 'urgency',
            options: [
                "Emergency - Need service today",
                "Urgent - Within 2-3 days",
                "Soon - This week",
                "Planning - Just getting quotes"
            ],
            required: true
        },
        {
            id: 'confirmation',
            message: "Perfect! Thanks {name}. We've received your information and will contact you at {phone} within 1 business hour. For immediate assistance, call us at {phone}!",
            type: 'final',
            showPhone: true
        }
    ];

    // Create Widget HTML
    function createWidget() {
        const widgetHTML = `
            <div id="dfw-chat-widget" class="dfw-chat-widget">
                <!-- Chat Toggle Button -->
                <button id="dfw-chat-toggle" class="dfw-chat-toggle" aria-label="Open chat">
                    <svg class="dfw-chat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <span class="dfw-chat-toggle-text">Chat</span>
                </button>

                <!-- Chat Panel -->
                <div id="dfw-chat-panel" class="dfw-chat-panel">
                    <!-- Chat Header -->
                    <div class="dfw-chat-header">
                        <div class="dfw-chat-header-info">
                            <h3 class="dfw-chat-title">${config.businessName}</h3>
                            <p class="dfw-chat-status">🟢 Online - Ready to help</p>
                        </div>
                        <button id="dfw-chat-close" class="dfw-chat-close" aria-label="Close chat">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    <!-- Chat Messages -->
                    <div id="dfw-chat-messages" class="dfw-chat-messages">
                        <!-- Messages will be inserted here -->
                    </div>

                    <!-- Chat Input Area -->
                    <div id="dfw-chat-input-area" class="dfw-chat-input-area">
                        <!-- Quick replies or input field will be inserted here -->
                    </div>

                    <!-- Phone CTA -->
                    <div class="dfw-chat-phone-cta">
                        <span>Prefer to call?</span>
                        <a href="tel:8175550445">${config.phone}</a>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', widgetHTML);
        attachEventListeners();
        
        // Show widget after delay
        setTimeout(() => {
            document.getElementById('dfw-chat-toggle').classList.add('dfw-chat-visible');
        }, config.delay);
    }

    // Attach Event Listeners
    function attachEventListeners() {
        const toggle = document.getElementById('dfw-chat-toggle');
        const close = document.getElementById('dfw-chat-close');
        const panel = document.getElementById('dfw-chat-panel');

        toggle.addEventListener('click', toggleChat);
        close.addEventListener('click', toggleChat);

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (isOpen && !panel.contains(e.target) && !toggle.contains(e.target)) {
                toggleChat();
            }
        });
    }

    // Toggle Chat Open/Close
    function toggleChat() {
        isOpen = !isOpen;
        const panel = document.getElementById('dfw-chat-panel');
        const toggle = document.getElementById('dfw-chat-toggle');

        if (isOpen) {
            panel.classList.add('dfw-chat-open');
            toggle.classList.add('dfw-chat-active');
            
            // Start chat if first time
            if (currentStep === 0) {
                startChat();
            }
        } else {
            panel.classList.remove('dfw-chat-open');
            toggle.classList.remove('dfw-chat-active');
        }
    }

    // Start Chat Flow
    function startChat() {
        currentStep = 0;
        leadData = {};
        renderStep();
    }

    // Render Current Step
    function renderStep() {
        const step = chatFlow[currentStep];
        const messagesContainer = document.getElementById('dfw-chat-messages');
        const inputArea = document.getElementById('dfw-chat-input-area');

        // Add bot message
        addBotMessage(step.message);

        // Render input area based on step type
        if (step.type === 'input') {
            renderTextInput(step);
        } else if (step.type === 'select') {
            renderSelectInput(step);
        } else if (step.type === 'final') {
            renderFinalMessage(step);
        } else if (step.quickReplies) {
            renderQuickReplies(step.quickReplies);
        }
    }

    // Add Bot Message
    function addBotMessage(text) {
        const messagesContainer = document.getElementById('dfw-chat-messages');
        
        // Replace placeholders
        text = text.replace('{name}', leadData.name || '');
        text = text.replace('{phone}', leadData.phone || '');

        const messageHTML = `
            <div class="dfw-chat-message dfw-chat-bot">
                <div class="dfw-chat-message-bubble">
                    ${text}
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        scrollToBottom();
    }

    // Add User Message
    function addUserMessage(text) {
        const messagesContainer = document.getElementById('dfw-chat-messages');
        
        const messageHTML = `
            <div class="dfw-chat-message dfw-chat-user">
                <div class="dfw-chat-message-bubble">
                    ${text}
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        scrollToBottom();
    }

    // Render Quick Reply Buttons
    function renderQuickReplies(replies) {
        const inputArea = document.getElementById('dfw-chat-input-area');
        
        const buttonsHTML = `
            <div class="dfw-chat-quick-replies">
                ${replies.map(reply => `
                    <button class="dfw-chat-quick-reply" data-value="${reply.value}">
                        ${reply.text}
                    </button>
                `).join('')}
            </div>
        `;

        inputArea.innerHTML = buttonsHTML;

        // Attach click handlers
        inputArea.querySelectorAll('.dfw-chat-quick-reply').forEach(btn => {
            btn.addEventListener('click', function() {
                const value = this.dataset.value;
                const text = this.textContent;
                handleQuickReply(value, text);
            });
        });
    }

    // Handle Quick Reply Click
    function handleQuickReply(value, text) {
        addUserMessage(text);
        leadData[currentStep === 0 ? 'initial_interest' : 'response'] = value;
        
        // Determine next step
        if (value === 'emergency') {
            currentStep = chatFlow.findIndex(s => s.id === 'emergency');
        } else if (value === 'non_emergency') {
            currentStep = chatFlow.findIndex(s => s.id === 'non_emergency');
        } else {
            currentStep++;
        }
        
        setTimeout(() => renderStep(), 500);
    }

    // Render Text Input
    function renderTextInput(step) {
        const inputArea = document.getElementById('dfw-chat-input-area');
        
        inputArea.innerHTML = `
            <form class="dfw-chat-input-form">
                <input 
                    type="${step.field === 'email' ? 'email' : step.field === 'phone' ? 'tel' : 'text'}" 
                    placeholder="${step.field === 'phone' ? 'Your phone number' : step.field === 'email' ? 'Your email' : 'Your name'}"
                    required
                    class="dfw-chat-input"
                >
                <button type="submit" class="dfw-chat-submit">Send</button>
            </form>
        `;

        const form = inputArea.querySelector('form');
        const input = inputArea.querySelector('input');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const value = input.value.trim();
            if (value) {
                handleTextInput(step.field, value);
            }
        });

        input.focus();
    }

    // Handle Text Input
    function handleTextInput(field, value) {
        addUserMessage(value);
        leadData[field] = value;
        currentStep++;
        setTimeout(() => renderStep(), 500);
    }

    // Render Select Input
    function renderSelectInput(step) {
        const inputArea = document.getElementById('dfw-chat-input-area');
        
        inputArea.innerHTML = `
            <div class="dfw-chat-select-options">
                ${step.options.map(option => `
                    <button class="dfw-chat-select-option" data-value="${option}">
                        ${option}
                    </button>
                `).join('')}
            </div>
        `;

        inputArea.querySelectorAll('.dfw-chat-select-option').forEach(btn => {
            btn.addEventListener('click', function() {
                const value = this.textContent;
                handleTextInput(step.field, value);
            });
        });
    }

    // Render Final Message
    function renderFinalMessage(step) {
        const inputArea = document.getElementById('dfw-chat-input-area');
        
        let message = step.message;
        message = message.replace('{name}', leadData.name || '');
        message = message.replace('{phone}', leadData.phone || '');

        inputArea.innerHTML = `
            <div class="dfw-chat-final">
                <p>${message}</p>
                ${step.showPhone ? `
                    <a href="tel:8175550445" class="dfw-chat-call-btn">
                        📞 Call Now
                    </a>
                ` : ''}
                <button class="dfw-chat-restart" onclick="document.getElementById('dfw-chat-widget').restartChat()">
                    Start Over
                </button>
            </div>
        `;

        // Submit lead data (in production, send to backend)
        submitLeadData();
    }

    // Submit Lead Data
    function submitLeadData() {
        console.log('Lead captured:', leadData);
        
        // In production, send to your backend:
        // fetch('/api/lead', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(leadData)
        // });

        // Track conversion
        if (typeof gtag !== 'undefined') {
            gtag('event', 'chat_lead_capture', {
                event_category: 'Chat Widget',
                event_label: leadData.service || 'General inquiry'
            });
        }
    }

    // Scroll to Bottom
    function scrollToBottom() {
        const messagesContainer = document.getElementById('dfw-chat-messages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Restart Chat (global function)
    window.restartChat = function() {
        startChat();
    };

    // Inject Widget Styles
    function injectStyles() {
        const styles = `
            <style>
                .dfw-chat-widget {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    z-index: 9999;
                    font-family: 'Inter', system-ui, sans-serif;
                }

                .dfw-chat-toggle {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: ${config.primaryColor};
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                    transition: all 0.3s ease;
                    position: relative;
                }

                .dfw-chat-toggle:hover {
                    transform: scale(1.1);
                    background: #1E3A8A;
                }

                .dfw-chat-icon {
                    width: 28px;
                    height: 28px;
                    color: white;
                }

                .dfw-chat-toggle-text {
                    position: absolute;
                    right: 70px;
                    background: white;
                    padding: 6px 12px;
                    border-radius: 6px;
                    font-size: 14px;
                    font-weight: 600;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                    white-space: nowrap;
                }

                .dfw-chat-toggle:hover .dfw-chat-toggle-text {
                    opacity: 1;
                    visibility: visible;
                }

                .dfw-chat-panel {
                    position: fixed;
                    bottom: 100px;
                    right: 20px;
                    width: 380px;
                    max-height: 600px;
                    background: white;
                    border-radius: 16px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    transform: scale(0.8) translateY(20px);
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                }

                .dfw-chat-panel.dfw-chat-open {
                    transform: scale(1) translateY(0);
                    opacity: 1;
                    visibility: visible;
                }

                .dfw-chat-header {
                    background: ${config.primaryColor};
                    color: white;
                    padding: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .dfw-chat-title {
                    font-size: 16px;
                    font-weight: 600;
                    margin: 0;
                }

                .dfw-chat-status {
                    font-size: 13px;
                    opacity: 0.9;
                    margin: 4px 0 0 0;
                }

                .dfw-chat-close {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 4px;
                }

                .dfw-chat-close svg {
                    width: 20px;
                    height: 20px;
                    color: white;
                }

                .dfw-chat-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    background: #F8FAFC;
                }

                .dfw-chat-message {
                    margin-bottom: 16px;
                    display: flex;
                }

                .dfw-chat-message.dfw-chat-bot {
                    justify-content: flex-start;
                }

                .dfw-chat-message.dfw-chat-user {
                    justify-content: flex-end;
                }

                .dfw-chat-message-bubble {
                    max-width: 80%;
                    padding: 12px 16px;
                    border-radius: 16px;
                    font-size: 14px;
                    line-height: 1.5;
                }

                .dfw-chat-bot .dfw-chat-message-bubble {
                    background: white;
                    color: #1E293B;
                    border-bottom-left-radius: 4px;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }

                .dfw-chat-user .dfw-chat-message-bubble {
                    background: ${config.primaryColor};
                    color: white;
                    border-bottom-right-radius: 4px;
                }

                .dfw-chat-input-area {
                    padding: 16px;
                    background: white;
                    border-top: 1px solid #E2E8F0;
                    min-height: 80px;
                }

                .dfw-chat-quick-replies {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .dfw-chat-quick-reply {
                    background: ${config.primaryColor};
                    color: white;
                    border: none;
                    padding: 10px 16px;
                    border-radius: 20px;
                    font-size: 13px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .dfw-chat-quick-reply:hover {
                    background: #1E3A8A;
                    transform: translateY(-2px);
                }

                .dfw-chat-input-form {
                    display: flex;
                    gap: 8px;
                }

                .dfw-chat-input {
                    flex: 1;
                    padding: 12px 16px;
                    border: 1px solid #E2E8F0;
                    border-radius: 8px;
                    font-size: 14px;
                    font-family: inherit;
                }

                .dfw-chat-input:focus {
                    outline: none;
                    border-color: ${config.primaryColor};
                }

                .dfw-chat-submit {
                    background: ${config.primaryColor};
                    color: white;
                    border: none;
                    padding: 12px 20px;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .dfw-chat-submit:hover {
                    background: #1E3A8A;
                }

                .dfw-chat-select-options {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .dfw-chat-select-option {
                    background: white;
                    border: 1px solid ${config.primaryColor};
                    color: ${config.primaryColor};
                    padding: 12px 16px;
                    border-radius: 8px;
                    font-size: 14px;
                    cursor: pointer;
                    text-align: left;
                    transition: all 0.2s ease;
                }

                .dfw-chat-select-option:hover {
                    background: ${config.primaryColor};
                    color: white;
                }

                .dfw-chat-final {
                    text-align: center;
                }

                .dfw-chat-final p {
                    margin-bottom: 16px;
                    font-size: 14px;
                    line-height: 1.6;
                }

                .dfw-chat-call-btn {
                    display: inline-block;
                    background: ${config.secondaryColor};
                    color: white;
                    padding: 12px 24px;
                    border-radius: 8px;
                    font-weight: 600;
                    margin-bottom: 12px;
                }

                .dfw-chat-restart {
                    background: none;
                    border: none;
                    color: ${config.primaryColor};
                    cursor: pointer;
                    font-size: 14px;
                    text-decoration: underline;
                }

                .dfw-chat-phone-cta {
                    text-align: center;
                    padding: 12px 16px;
                    background: #F8FAFC;
                    border-top: 1px solid #E2E8F0;
                    font-size: 13px;
                }

                .dfw-chat-phone-cta a {
                    color: ${config.primaryColor};
                    font-weight: 600;
                    margin-left: 8px;
                }

                @media (max-width: 480px) {
                    .dfw-chat-panel {
                        width: calc(100vw - 40px);
                        right: 20px;
                        bottom: 100px;
                        max-height: 70vh;
                    }
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', styles);
    }

    // Initialize Widget
    injectStyles();
    createWidget();

    console.log('DFW HVAC Chat Widget initialized');
})();
