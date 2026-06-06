import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiOutlineSparkles, HiPaperAirplane, HiChat } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import useAuthStore from '../context/AuthContext';
import ChatBubble from '../components/ChatBubble';
import LoadingSpinner from '../components/LoadingSpinner';

const AIStylist = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const threadEndRef = useRef(null);

  const scrollToBottom = () => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please log in or sign up to consult the AI Digital Stylist.');
      navigate('/login?redirect=/stylist');
      return;
    }

    const fetchHistory = async () => {
      try {
        const { data } = await api.get('/chat/sessions');
        const list = data.data || [];
        setMessages(list);

        // If user just completed quiz, trigger an introductory request
        if (location.state?.quizSubmitted && list.length === 0) {
          handleInitStylistQuizRecommendation();
        } else if (list.length === 0) {
          // Send initial stylist message
          setMessages([
            {
              role: 'assistant',
              content: 'Hello! I am your AI Style Advisor. Tell me what vibe or event you are dressing up for today, and I will recommend some matching designer pieces!',
            },
          ]);
        }
      } catch (err) {
        console.error('Failed to load chat history:', err);
      } finally {
        setLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatLoading]);

  const handleInitStylistQuizRecommendation = async () => {
    setChatLoading(true);
    try {
      const { data } = await api.post('/chat', {
        message: 'Recommend some items based on my new style personality quiz answers!',
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'user',
          content: 'I just finished my style quiz, what fits do you recommend?',
        },
        data.data,
      ]);
    } catch (err) {
      console.error('Failed quiz initialization response:', err);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setChatLoading(true);

    try {
      const { data } = await api.post('/chat', { message: userMessage.content });
      setMessages((prev) => [...prev, data.data]);
    } catch (err) {
      console.error('Stylist messaging failed:', err);
      toast.error('Stylist is currently offline. Please try again.');
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 h-[calc(100vh-4rem)] flex flex-col justify-between">
      {/* Header Info */}
      <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-4 shadow-sm flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-md">
            <HiOutlineSparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">AI Stylist Advisor</h2>
            <p className="text-[10px] text-brand-text-secondary">Personalized curation, fits and trends recommendations</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          Online
        </span>
      </div>

      {/* Messages area */}
      <div className="flex-1 bg-gray-50/50 dark:bg-brand-bg-dark/40 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 overflow-y-auto space-y-4 mb-4">
        {loadingHistory ? (
          <div className="h-full flex items-center justify-center">
            <LoadingSpinner size="md" />
          </div>
        ) : (
          <>
            {messages.map((msg, index) => (
              <ChatBubble key={index} message={msg} />
            ))}

            {chatLoading && (
              <div className="flex w-full items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-sm flex-shrink-0">
                  <HiOutlineSparkles className="w-4 h-4 text-white animate-spin-slow" />
                </div>
                <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-sm text-sm text-brand-text-secondary flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={threadEndRef} />
          </>
        )}
      </div>

      {/* Message input */}
      <form onSubmit={handleSendMessage} className="relative flex-shrink-0">
        <input
          type="text"
          placeholder="Ask stylist: 'Recommend a streetwear outfit for a party'..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={chatLoading}
          className="w-full pl-6 pr-14 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-brand-surface-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-sm shadow-md text-gray-900 dark:text-white"
        />
        <button
          type="submit"
          disabled={chatLoading || !inputText.trim()}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-brand-primary text-white hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <HiPaperAirplane className="w-4 h-4 text-white" />
        </button>
      </form>
    </div>
  );
};

export default AIStylist;
