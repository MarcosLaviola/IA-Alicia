
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Message, MessageRole } from './types';
import { ALICIA_SYSTEM_INSTRUCTION, INITIAL_ALICIA_MESSAGE } from './constants';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_ALICIA_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatRef = useRef<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const initializeChat = useCallback(() => {
    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set. Please configure it.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const newChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: ALICIA_SYSTEM_INSTRUCTION,
        },
      });
      chatRef.current = newChat;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred during initialization.');
      console.error(e);
    }
  }, []);

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);

    const userMessage: Message = {
      role: MessageRole.USER,
      content: text,
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      if (!chatRef.current) {
        throw new Error("Chat is not initialized.");
      }
      
      const stream = await chatRef.current.sendMessageStream({ message: text });
      
      let modelResponse = '';
      setMessages(prev => [...prev, { role: MessageRole.MODEL, content: '...' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = modelResponse;
          return newMessages;
        });
      }

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Desculpe, não consegui processar sua mensagem. ${errorMessage}`);
      setMessages(prev => [...prev, { role: MessageRole.MODEL, content: `Ocorreu um erro. Por favor, tente novamente. 🙏` }]);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 text-gray-800">
      <Header />
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && messages[messages.length - 1].role === MessageRole.USER && (
           <ChatMessage message={{ role: MessageRole.MODEL, content: '...' }} />
        )}
      </div>
      {error && (
        <div className="p-4 text-center text-red-600 bg-red-100 border-t border-red-200">
          {error}
        </div>
      )}
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
