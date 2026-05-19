import React, { useState, useEffect ,useContext} from 'react';
import { Send, Menu, MessageSquare, Plus } from 'lucide-react';
import {toast} from 'react-toastify'
import { UserContext } from '../../context.jsx';
import { Link } from 'react-router-dom';

const Law = () => {
  const [inputValue, setInputValue] = useState('');
  const {user,isLoggedin,getAuthState} = useContext(UserContext)
  const [messages, setMessages] = useState([
    { id: 1, type: 'assistant', content: 'Hello! How can I help you today?' },
  ]);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(()=>{
    getAuthState();
  },[])

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    try {
      const res = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: inputValue }),
      });

      const data = await res.json();
      if (data.success) {
        const botMessage = {
          id: messages.length + 2,
          type: 'assistant',
          content: data.response,
        };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };
///  const userId=null;
//  if(isLoggedin){
  const userId = user?._id;
//  }
  
  const handleSaveChat = async () => {
    if (!userId || messages.length < 2) {
      return;
    }
    // const prompt = messages.find(m => m.type === 'user')?.content;
    // const response = messages.find(m => m.type === 'assistant' && m.id > 1)?.content;

    // if (!prompt || !response) return;
    if(messages.length == 0){
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/synopses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ userId, messages }),
      });

      const result = await res.json();
      if (result.success) {
        await fetchChatHistory();
        toast.success("Chat saved!");
      } else {
        toast.error("Save failed:", result.message);
      }
    } catch (error) {
      toast.error("Error saving chat:", error);
    }
  };

  const fetchChatHistory = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/synopses/${userId}`, {
        credentials: 'include',
      });
      const result = await res.json();

      if (result.success && Array.isArray(result.data)) {
        const updated = result.data.map(chat => ({ ...chat, active: false }));
        setChatHistory(updated);
      } else {
        toast.error("Invalid chat history response:", result);
      }
    } catch (err) {
      toast.error("Error loading history:", err);
    }
  };

  const handleSelectChat = (id) => {
    const selectedChat = chatHistory.find(chat => chat._id === id);
    if (!selectedChat) return;

    setChatHistory(prev =>
      prev.map(chat => ({ ...chat, active: chat._id === id }))
    );

    setMessages(selectedChat.messages);
  };

  //On page load this function is called
  useEffect(() => {
    if (userId) fetchChatHistory();
  }, [userId]);

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-64 p-4 border-r border-gray-700 flex flex-col">
        <div className="flex items-center mb-4">
          <Menu className="mr-2" />
          <Link to='/profile' > <h1 className="text-lg font-bold"> Chat History</h1></Link>
        </div>

        <button
          onClick={() => {
            setMessages([{ id: 1, type: 'assistant', content: 'Hello! How can I help you today?' }]);
          }}
          className="flex items-center space-x-2 w-full p-3 rounded-lg bg-orange-500 text-black hover:bg-orange-600 mb-2"
        >
          <Plus size={16} />
          <span>New Chat</span>
        </button>

        <button      
          onClick={handleSaveChat}
          className="flex items-center space-x-2 w-full p-3 rounded-lg border border-orange-500 hover:bg-orange-500 hover:text-black"
        >
          <Plus size={16} />
          <span>Save Chat</span>
        </button>

        <div className="mt-4 overflow-y-auto flex-1">
          {chatHistory.map((chat, index) => (
            <div
              key={chat._id}
              onClick={() => handleSelectChat(chat._id)}
              className={`flex items-center space-x-2 p-3 rounded-lg cursor-pointer mb-2 ${
                chat.active ? 'bg-orange-600 text-black' : 'hover:bg-gray-800'
              }`}
            >
              <MessageSquare size={16} />
              <span className="text-sm truncate">{`History ${index + 1}`}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-4 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}
            >
              <div
                className={`inline-block p-3 rounded-lg ${
                  msg.type === 'user' ? 'bg-blue-600' : 'bg-gray-800'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-700 flex">
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="ml-2 px-4 py-2 bg-orange-500 text-black rounded-lg hover:bg-orange-600"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Law;
