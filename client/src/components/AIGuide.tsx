import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Mic, Volume2, X, Send, Loader2, Lightbulb } from 'lucide-react';
import { trpc } from '../lib/trpc';

interface AIGuideProps {
  stageId?: string;
  language: 'ar' | 'en';
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const AIGuide: React.FC<AIGuideProps> = ({ stageId, language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const isArabic = language === 'ar';

  // tRPC mutations
  const chatMutation = trpc.ai.chat.useMutation();
  const hintMutation = trpc.ai.generatePuzzleHint.useMutation();

  const guideName = isArabic ? 'مرشد الرحلة' : 'Journey Guide';
  const placeholder = isArabic ? 'اسأل المرشد...' : 'Ask the guide...';

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = isArabic ? 'ar-SA' : 'en-US';

      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInputValue(transcript);
      };
    }
  }, [isArabic]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await chatMutation.mutateAsync({
        message: inputValue,
        stageId,
        language,
      });

      if (response.success) {
        const content = typeof response.message === 'string' ? response.message : '';
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: isArabic 
          ? 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة لاحقاً.'
          : 'Sorry, there was an error. Please try again later.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
    }
  };

  const handleSpeak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isArabic ? 'ar-SA' : 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleGetHint = async () => {
    setShowHint(true);
    setIsLoading(true);

    try {
      const response = await hintMutation.mutateAsync({
        puzzleQuestion: isArabic 
          ? 'حل اللغز التاريخي'
          : 'Solve the historical puzzle',
        language,
      });

      if (response.success) {
        const hintMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `💡 ${response.hint}`,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, hintMessage]);
      }
    } catch (error) {
      console.error('Hint error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* زر المرشد العائم */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/50 transition-all duration-300 hover:scale-110 group"
        title={guideName}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <>
            <MessageCircle size={24} className="text-white group-hover:animate-bounce" />
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
              !
            </span>
          </>
        )}
      </button>

      {/* نافذة المحادثة */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 z-40 w-96 max-w-[calc(100vw-2rem)] bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/30 rounded-2xl shadow-2xl shadow-amber-600/20 overflow-hidden flex flex-col max-h-96">
          {/* الرأس */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">{guideName}</h3>
                <p className="text-xs text-amber-100">
                  {isArabic ? 'متصل' : 'Online'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>

          {/* المحادثات */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 py-8">
                <p className="text-sm">
                  {isArabic 
                    ? 'مرحباً! أنا مرشدك في هذه الرحلة التاريخية. اسأل عن أي شيء تريد معرفته.'
                    : 'Hello! I\'m your guide on this historical journey. Ask me anything!'
                  }
                </p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-700 text-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  {message.role === 'assistant' && (
                    <button
                      onClick={() => handleSpeak(message.content)}
                      className="mt-2 text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1"
                    >
                      <Volume2 size={14} />
                      {isArabic ? 'استمع' : 'Listen'}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 text-gray-200 px-4 py-2 rounded-lg flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  <span className="text-sm">
                    {isArabic ? 'جاري الكتابة...' : 'Typing...'}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* حقل الإدخال */}
          <div className="border-t border-slate-700 p-4 space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={placeholder}
                className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-600 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="p-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 rounded-lg text-white transition-colors"
              >
                <Send size={18} />
              </button>
            </div>

            {/* أزرار الصوت والتلميحات */}
            <div className="flex gap-2">
              <button
                onClick={handleStartListening}
                disabled={isListening}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                  isListening
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                <Mic size={16} />
                {isArabic ? 'تحدث' : 'Speak'}
              </button>
              <button
                onClick={handleGetHint}
                disabled={isLoading}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-700 text-gray-300 hover:bg-slate-600 transition-colors text-sm font-medium"
              >
                <Lightbulb size={16} />
                {isArabic ? 'تلميح' : 'Hint'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
