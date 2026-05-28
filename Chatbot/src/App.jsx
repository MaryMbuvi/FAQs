import React, { useState, useEffect, useRef } from 'react';

// --- DATA: Topics and FAQs ---
const TOPICS = [
  { id: 'all', label: 'All Topics' },
  { id: 'stis', label: 'Sexually Transmitted Infections (STIs)' },
  { id: 'contraceptives', label: 'Birth Control' },
  { id: 'pregnancy', label: 'Pregnancy' },
  { id: 'safety', label: 'Healthy Relationships & Abuse' },
  { id: 'identity', label: 'LGBTQ+' },
];

const FAQS = [
  // CONTRACEPTIVES (Birth Control)
  {
    id: 'id-bc-1', trackingId: 'faq-bc-1', topic: 'contraceptives',
    question: "What's the best birth control?",
    answer: "There's no one-size-fits-all! It totally depends on your lifestyle and body. Terrible at remembering pills? An IUD or implant might be your best option. Want protection from STIs and pregnancy? Condoms are a must. Check out our free clinic locator to chat with a non-judgmental doc about your options."
  },
  {
    id: 'id-bc-2', trackingId: 'faq-bc-2', topic: 'contraceptives',
    question: "Are condoms actually effective?",
    answer: "Condoms are highly effective when used correctly every single time. They are also the only method that protects against both pregnancy and STIs. It is always a great idea to pair them with another method like the pill or an IUD for extra peace of mind."
  },
  {
    id: 'id-bc-3', trackingId: 'faq-bc-3', topic: 'contraceptives',
    question: "Can I get birth control without my parents knowing?",
    answer: "In many places, yes. Title X clinics and Planned Parenthood offer confidential services to minors. Depending on your state laws, doctors may be legally required to keep your visit private. You can use our clinic locator to find a youth-friendly provider and ask them about their privacy policies."
  },
  // STIs
  {
    id: 'id-sti-1', trackingId: 'faq-sti-1', topic: 'stis',
    question: "How often should I get STI tested?",
    answer: "Rule of thumb: get tested every time you have a new partner, or at least once a year if you're sexually active. It is basically just regular self-care! Routine testing is quick, usually free, and the ultimate green flag in a relationship."
  },
  {
    id: 'id-sti-2', trackingId: 'faq-sti-2', topic: 'stis',
    question: "How do I even ask my partner to get tested?",
    answer: "Keep it casual but firm. Try saying something like, \"I really care about both of us being safe and healthy. Let's get tested together before we take things further.\" It does not mean you don't trust them; it means you are taking responsibility for your health."
  },
  {
    id: 'id-sti-3', trackingId: 'faq-sti-3', topic: 'stis',
    question: "Do STIs always show symptoms?",
    answer: "Definitely not. Many common STIs, like chlamydia and gonorrhea, often have zero symptoms for months or even years. You could feel perfectly fine and still pass it on. That is why getting tested regularly is the only way to know for sure."
  },
  // SAFETY & GBV
  {
    id: 'id-gbv-1', trackingId: 'faq-gbv-1', topic: 'safety',
    question: "My partner checks my phone... is that toxic?",
    answer: "Big red flag. In a healthy relationship, you both deserve privacy and trust. Checking your phone without permission, tracking your location, or isolating you from friends are signs of controlling behavior. You deserve to feel safe and respected at all times."
  },
  {
    id: 'id-gbv-2', trackingId: 'faq-gbv-2', topic: 'safety',
    question: "What does enthusiastic consent actually look like?",
    answer: "Consent is a clear, enthusiastic, and ongoing \"Yes.\" It is not just the absence of a \"No.\" If someone is silent, drunk, asleep, or hesitating, they are not consenting. Checking in with your partner constantly should feel natural and caring."
  },
  // PREGNANCY
  {
    id: 'id-preg-1', trackingId: 'faq-preg-1', topic: 'pregnancy',
    question: "I'm pregnant and freaking out. What now?",
    answer: "Take a deep breath. You have options, and you have rights. Depending on where you live, you can choose to parent, look into adoption, or have an abortion. No one else gets to make this choice for you. We have a confidential tool that links you to safe, judgment-free resources."
  },
  {
    id: 'id-preg-2', trackingId: 'faq-preg-2', topic: 'pregnancy',
    question: "How soon can I take a pregnancy test?",
    answer: "Most pregnancy tests are accurate starting from the first day of your missed period. If your periods are irregular or you do not track them, wait at least three weeks after you had unprotected sex to take a test for the best accuracy."
  },
  // IDENTITY
  {
    id: 'id-id-1', trackingId: 'faq-id-1', topic: 'identity',
    question: "Questioning my gender... am I normal?",
    answer: "Totally normal. Human identity is a massive, beautiful spectrum. Whether you're trans, nonbinary, gay, bi, pan, or just figuring it out, there is absolutely no rush to pick a label. You are valid exactly as you are."
  },
  {
    id: 'id-id-2', trackingId: 'faq-id-2', topic: 'identity',
    question: "How do I know if I'm bisexual or just confused?",
    answer: "It is perfectly okay to be confused or to try on different labels while you figure it out. Attraction can be fluid. If you feel attracted to more than one gender, bisexual is a great word to use, but you never have to force a label on yourself if it doesn't feel right."
  }
];

const INITIAL_MESSAGE = {
  type: 'bot',
  text: "Hey there! Welcome to the AFAF FAQ. No stigma, no judgment. Select a topic above, or pick a question below to get answers privately.",
  id: 'greeting'
};

export default function App() {
  const [activeTopic, setActiveTopic] = useState('all');
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [toastData, setToastData] = useState(null);

  const messagesEndRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle Topic Switch
  const handleTopicClick = (topicId, topicLabel) => {
    setActiveTopic(topicId);

    if (topicId !== 'all') {
      setMessages(prev => [
        ...prev,
        { type: 'system', text: `Viewing questions for: ${topicLabel}`, id: Date.now() }
      ]);
    }
  };

  // Handle Asking a Question
  const handleQuestionClick = (faq) => {
    setMessages(prev => [
      ...prev,
      { type: 'user', text: faq.question, id: Date.now() }
    ]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        { type: 'bot', text: faq.answer, id: Date.now() + 1 }
      ]);
      simulateAnalyticsEvent(faq.trackingId, faq.topic);
    }, 1200);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setIsTyping(false);
  };

  const simulateAnalyticsEvent = (id, topic) => {
    const payload = { event: 'faq_chatbot_click', properties: { faq_id: id, category: topic } };
    setToastData(JSON.stringify(payload, null, 2));
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => { setToastData(null); }, 4000);
  };

  const filteredFaqs = activeTopic === 'all'
    ? FAQS
    : FAQS.filter(faq => faq.topic === activeTopic);

  return (
    <div className="bg-[#FDF8F8] min-h-screen font-sans antialiased flex flex-col items-center">

      {/* Custom styles for animations and scrollbars */}
      <style>{`
        .chat-feed { scroll-behavior: smooth; }
        .chat-bubble { animation: popIn 0.3s cubic-bezier(0.1, 0.8, 0.2, 1); word-wrap: break-word; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .typing-dot { animation: wave 1.3s infinite ease-in-out; }
        .typing-dot:nth-child(2) { animation-delay: 0.15s; }
        .typing-dot:nth-child(3) { animation-delay: 0.3s; }
        @keyframes wave { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } }
        @keyframes popIn { 0% { transform: scale(0.9) translateY(10px); opacity: 0; } 100% { transform: scale(1) translateY(0); opacity: 1; } }
        .toast-enter { animation: slideUp 0.3s ease forwards; }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>

      {/* HEADER BANNER (Lavender area from the screenshot) */}
      <div className="w-full bg-[#E0D4FD] pt-16 pb-20 px-6 flex flex-col items-center rounded-b-[2.5rem] shadow-sm">
        <h1 
          className="text-[2.75rem] md:text-[4rem] font-black text-[#163D46] text-center max-w-3xl leading-[1.1] tracking-tight" 
          style={{fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif'}}
        >
          Frequently Asked<br/>Questions
        </h1>
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="w-full max-w-3xl px-4 flex flex-col mt-10 mb-16">
        
        {/* Topics Section matching the screenshot */}
        <h2 className="text-2xl font-extrabold text-[#163D46] mb-5 tracking-tight">Topics</h2>

        {/* Interactive Topic Pills */}
        <div className="flex flex-wrap gap-3 mb-10">
          {TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => handleTopicClick(topic.id, topic.label)}
              className={`px-5 py-2.5 rounded-xl text-[15px] font-bold transition-all border-2 ${
                activeTopic === topic.id
                  ? 'bg-[#E0D4FD] text-[#163D46] border-[#C8B4FA] shadow-sm'
                  : 'bg-white text-[#5F737B] border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-gray-50'
              }`}
            >
              {topic.label}
            </button>
          ))}
        </div>

        {/* CHATBOT WINDOW CONTAINER */}
        <div className="w-full h-[600px] bg-white rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col overflow-hidden">

          {/* Bot Header (Clean & Minimal) */}
          <div className="bg-white border-b border-gray-100 p-4 px-6 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                  <div className="text-xs font-black bg-[#E0D4FD] text-[#163D46] rounded-full w-10 h-10 flex items-center justify-center tracking-widest">
                      AFAF
                  </div>
                  <div>
                      <h3 className="font-extrabold text-lg text-[#163D46] leading-tight">AFAF Assistant</h3>
                      <p className="text-xs text-[#5F737B] flex items-center gap-1.5 mt-0.5 font-medium">
                          <span className="w-2 h-2 rounded-full bg-[#10B981] block"></span>
                          100% Private
                      </p>
                  </div>
              </div>
              <button onClick={handleResetChat} className="text-sm font-bold text-[#5F737B] hover:text-[#163D46] transition-colors underline decoration-gray-200 hover:decoration-[#E0D4FD] underline-offset-4">
                  Clear Chat
              </button>
          </div>

          {/* Chat History Feed */}
          <div className="chat-feed no-scrollbar flex-1 overflow-y-auto p-6 flex flex-col gap-5 bg-[#FDF8F8]/40">
              {messages.map((msg) => {
                if (msg.type === 'system') {
                  return (
                    <div key={msg.id} className="flex justify-center my-2">
                      <span className="text-[11px] font-bold text-[#5F737B] uppercase tracking-widest bg-white border border-gray-100 px-4 py-1.5 rounded-full shadow-sm">
                        {msg.text}
                      </span>
                    </div>
                  );
                }

                const isUser = msg.type === 'user';

                return (
                  <div key={msg.id} className={`chat-bubble max-w-[85%] md:max-w-[75%] text-[15px] leading-relaxed font-medium ${
                    isUser
                      ? 'bg-[#E0D4FD] text-[#163D46] self-end rounded-2xl rounded-tr-sm px-5 py-4 shadow-sm'
                      : 'bg-white text-[#163D46] border border-gray-100 self-start rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm'
                  }`}>
                      {msg.text}
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="chat-bubble max-w-[85%] bg-white border border-gray-100 self-start rounded-2xl rounded-tl-sm px-5 py-5 text-sm flex gap-1.5 items-center shadow-sm">
                    <div className="typing-dot w-2 h-2 bg-[#163D46]/40 rounded-full"></div>
                    <div className="typing-dot w-2 h-2 bg-[#163D46]/40 rounded-full"></div>
                    <div className="typing-dot w-2 h-2 bg-[#163D46]/40 rounded-full"></div>
                </div>
              )}

              {/* Invisible div to scroll to */}
              <div ref={messagesEndRef} />
          </div>

          {/* Interactive Menu (Quick Replies) */}
          <div className="bg-white border-t border-gray-100 p-5 shrink-0 z-10">
              <p className="text-xs font-black text-[#5F737B] uppercase tracking-widest mb-3 flex items-center gap-2">
                {isTyping ? "Assistant is typing..." : "Ask a question:"}
              </p>

              <div className="flex flex-col gap-2.5 max-h-[180px] overflow-y-auto no-scrollbar pr-2">
                  {filteredFaqs.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => handleQuestionClick(faq)}
                      disabled={isTyping}
                      className="text-left bg-white border-2 border-gray-100 hover:border-[#C8B4FA] hover:bg-[#F8F5FF] text-[#163D46] px-5 py-3 rounded-xl text-[14px] font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-between items-center group"
                    >
                      <span className="pr-4">{faq.question}</span>
                      <svg className="w-4 h-4 text-gray-300 group-hover:text-[#163D46] transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                  ))}
              </div>
          </div>
        </div>
      </div>

      {/* TRACKING SIMULATOR (Hidden on real site) */}
      {toastData && (
        <div className="fixed bottom-6 right-6 bg-[#163D46] text-white p-4 rounded-xl shadow-2xl max-w-sm z-50 toast-enter">
            <div className="flex items-start gap-3">
                <div className="bg-[#E0D4FD]/20 text-[#E0D4FD] p-2 rounded-lg shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                    <h4 className="font-bold text-sm">Event Tracked</h4>
                    <pre className="text-[10px] text-gray-300 mt-1 font-mono whitespace-pre-wrap">{toastData}</pre>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}