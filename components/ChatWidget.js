function ChatWidget() {
  try {
    const [isOpen, setIsOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([
      { role: 'agent', text: 'Bonjour ! Je suis votre conseiller ING. Comment puis-je vous aider aujourd\'hui ?' }
    ]);
    const [input, setInput] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const messagesEndRef = React.useRef(null);

    React.useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
      if (!input.trim()) return;

      const userMessage = input.trim();
      setInput('');
      setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
      setLoading(true);

      const response = await getSupportResponse(userMessage, messages);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'agent', text: response }]);
        setLoading(false);
      }, 1000);
    };

    return (
      <>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--primary-color)] text-white rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center z-50"
          data-name="chat-toggle" data-file="components/ChatWidget.js"
        >
          <div className={`icon-${isOpen ? 'x' : 'message-circle'} text-2xl`}></div>
        </button>

        {isOpen && (
          <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl flex flex-col z-50">
            <div className="bg-[var(--secondary-color)] text-white p-4 rounded-t-lg">
              <h3 className="font-semibold">Support Client ING</h3>
              <p className="text-sm opacity-90">En ligne</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${
                    msg.role === 'user' 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Votre message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
                <button
                  onClick={handleSend}
                  className="px-4 py-2 bg-[var(--primary-color)] text-white rounded hover:opacity-90 transition-opacity"
                >
                  <div className="icon-send text-lg"></div>
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  } catch (error) {
    console.error('ChatWidget component error:', error);
    return null;
  }
}