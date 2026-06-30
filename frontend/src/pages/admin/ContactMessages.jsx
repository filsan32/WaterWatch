// src/pages/admin/ContactMessages.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Load messages from localStorage
    const savedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    setMessages(savedMessages);
  }, []);

  const deleteMessage = (id) => {
    const filtered = messages.filter(msg => msg.id !== id);
    setMessages(filtered);
    localStorage.setItem('contactMessages', JSON.stringify(filtered));
    toast.success('Message deleted');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800">Contact Messages</h1>
        <p className="text-gray-600">Messages sent from the contact form</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-envelope-open-text text-4xl text-gray-300 mb-4"></i>
            <p className="text-gray-500">No messages yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-6 ${msg.status === 'unread' ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{msg.name}</h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                        {msg.status || 'unread'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{msg.email}</p>
                    <p className="text-sm font-medium text-gray-700 mt-2">Subject: {msg.subject}</p>
                    <p className="text-gray-600 mt-2">{msg.message}</p>
                    <p className="text-xs text-gray-400 mt-3">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactMessages;