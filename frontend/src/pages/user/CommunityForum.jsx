// src/pages/CommunityForum.jsx
import React, { useState, useEffect } from 'react';

const CommunityForum = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'suggestion' });
  const [activeDiscussion, setActiveDiscussion] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState('');
  const [replies, setReplies] = useState({});

  const categories = [
    { id: 'all', name: 'All Discussions', count: 24, color: 'bg-gray-500' },
    { id: 'suggestion', name: 'Suggestions', count: 8, color: 'bg-blue-500' },
    { id: 'concern', name: 'Concerns', count: 6, color: 'bg-red-500' },
    { id: 'maintenance', name: 'Maintenance', count: 5, color: 'bg-yellow-500' },
    { id: 'water-quality', name: 'Water Quality', count: 3, color: 'bg-green-500' },
    { id: 'general', name: 'General', count: 2, color: 'bg-purple-500' }
  ];

  const discussions = [
    {
      id: 1,
      title: 'Water pressure issues in Residential Area A',
      author: 'Ahmed Mohamed',
      category: 'concern',
      replies: 12,
      views: 45,
      lastActivity: '2 hours ago',
      pinned: true,
      content: 'For the past week, we\'ve been experiencing very low water pressure in Residential Area A, especially during peak hours (6-9 AM and 6-9 PM). Is anyone else facing this issue?'
    },
    {
      id: 2,
      title: 'Suggestion: Extended water supply hours during Ramadan',
      author: 'Fatima Hassan',
      category: 'suggestion',
      replies: 8,
      views: 32,
      lastActivity: '5 hours ago',
      pinned: true,
      content: 'During Ramadan, we need water for iftar preparation and late-night usage. Could the municipality extend water supply hours to accommodate fasting residents?'
    },
    {
      id: 3,
      title: 'Brown water coming from taps this morning',
      author: 'John Kimani',
      category: 'water-quality',
      replies: 15,
      views: 67,
      lastActivity: '1 day ago',
      pinned: false,
      content: 'Woke up to brown-colored water this morning in Sector 5. Reported to authorities but would like to know if others are affected.'
    },
    {
      id: 4,
      title: 'Proposal for community rainwater harvesting',
      author: 'Maria Auma',
      category: 'suggestion',
      replies: 6,
      views: 28,
      lastActivity: '2 days ago',
      pinned: false,
      content: 'With the rainy season approaching, I propose we install community rainwater harvesting systems in each residential block.'
    },
    {
      id: 5,
      title: 'Scheduled maintenance notification system',
      author: 'David Omondi',
      category: 'suggestion',
      replies: 4,
      views: 19,
      lastActivity: '3 days ago',
      pinned: false,
      content: 'We need a better system to notify residents about scheduled water maintenance. Many were caught unprepared last time.'
    }
  ];

  // Initialize messages for each discussion
  useEffect(() => {
    const initialMessages = {
      1: [
        { id: 1, author: 'Ahmed Mohamed', content: 'Same issue here in Block 3. Pressure is almost non-existent in the mornings.', timestamp: '2 hours ago', likes: 5 },
        { id: 2, author: 'Samira Ali', content: 'Yes! I\'ve noticed this too. Called the helpline and they said there\'s a leak being fixed.', timestamp: '1 hour ago', likes: 3 },
        { id: 3, author: 'Omar Hassan', content: 'We need to collectively file a complaint. Individual reports don\'t seem to get attention.', timestamp: '45 minutes ago', likes: 8 }
      ],
      2: [
        { id: 1, author: 'Fatima Hassan', content: 'This would really help families preparing iftar meals.', timestamp: '5 hours ago', likes: 12 },
        { id: 2, author: 'Abdullahi Mohamed', content: 'Great suggestion! I support this 100%.', timestamp: '3 hours ago', likes: 7 },
        { id: 3, author: 'Aisha Omar', content: 'Maybe we can create a petition?', timestamp: '1 hour ago', likes: 4 }
      ]
    };
    setMessages(initialMessages);
  }, []);

  const filteredDiscussions = activeCategory === 'all' 
    ? discussions 
    : discussions.filter(discussion => discussion.category === activeCategory);

  const handleSubmitPost = (e) => {
    e.preventDefault();
    alert('Discussion posted successfully!');
    setNewPost({ title: '', content: '', category: 'suggestion' });
    document.getElementById('new-post-modal').close();
  };

  const handleSendMessage = (discussionId) => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      author: 'You',
      content: newMessage,
      timestamp: 'Just now',
      likes: 0
    };
    
    setMessages(prev => ({
      ...prev,
      [discussionId]: [...(prev[discussionId] || []), newMsg]
    }));
    
    setNewMessage('');
    
    // Update discussion stats
    const discussion = discussions.find(d => d.id === discussionId);
    if (discussion) {
      discussion.replies += 1;
      discussion.lastActivity = 'Just now';
    }
  };

  const handleLikeMessage = (discussionId, messageId) => {
    setMessages(prev => ({
      ...prev,
      [discussionId]: prev[discussionId].map(msg => 
        msg.id === messageId ? { ...msg, likes: msg.likes + 1 } : msg
      )
    }));
  };

  const handleReplyToMessage = (discussionId, messageId) => {
    setReplies(prev => ({
      ...prev,
      [messageId]: !prev[messageId]
    }));
  };

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'bg-gray-500';
  };

  const openDiscussionChat = (discussion) => {
    setActiveDiscussion(discussion);
    document.getElementById('discussion-chat-modal').showModal();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Community Forum</h1>
              <p className="text-gray-600">Discuss water issues and suggestions with the community</p>
            </div>
            <button 
              className="px-4 py-2 bg-water-500 text-white rounded-lg hover:bg-water-600"
              onClick={() => document.getElementById('new-post-modal').showModal()}
            >
              <i className="fas fa-plus mr-2"></i>
              New Discussion
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Categories Sidebar */}
          <div className="lg:w-64 border-r border-gray-200">
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg text-left ${
                      activeCategory === category.id
                        ? 'bg-water-50 border border-water-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${category.color} rounded-full`}></div>
                      <span className="font-medium text-gray-700">{category.name}</span>
                    </div>
                    <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Discussions List */}
          <div className="flex-1">
            {/* Pinned Discussions */}
            {filteredDiscussions.filter(d => d.pinned).length > 0 && (
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-thumbtack text-yellow-500 mr-2"></i>
                  Pinned Discussions
                </h3>
                <div className="space-y-4">
                  {filteredDiscussions.filter(d => d.pinned).map(discussion => (
                    <div key={discussion.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${getCategoryColor(discussion.category)}`}>
                              {categories.find(c => c.id === discussion.category)?.name}
                            </span>
                            <h4 
                              className="font-semibold text-gray-800 hover:text-water-600 cursor-pointer"
                              onClick={() => openDiscussionChat(discussion)}
                            >
                              {discussion.title}
                            </h4>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{discussion.content.substring(0, 100)}...</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>By {discussion.author}</span>
                            <span>{discussion.replies} replies</span>
                            <span>{discussion.views} views</span>
                            <span>Last activity {discussion.lastActivity}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            className="text-gray-400 hover:text-water-500"
                            onClick={() => openDiscussionChat(discussion)}
                            title="Join discussion"
                          >
                            <i className="fas fa-comment-alt"></i>
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <i className="fas fa-ellipsis-v"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All Discussions */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">All Discussions</h3>
              <div className="space-y-4">
                {filteredDiscussions.filter(d => !d.pinned).map(discussion => (
                  <div key={discussion.id} className="border border-gray-200 rounded-lg p-4 hover:border-water-300 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${getCategoryColor(discussion.category)}`}>
                            {categories.find(c => c.id === discussion.category)?.name}
                          </span>
                          <h4 
                            className="font-semibold text-gray-800 hover:text-water-600 cursor-pointer"
                            onClick={() => openDiscussionChat(discussion)}
                          >
                            {discussion.title}
                          </h4>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{discussion.content.substring(0, 120)}...</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>By {discussion.author}</span>
                          <span>{discussion.replies} replies</span>
                          <span>{discussion.views} views</span>
                          <span>Last activity {discussion.lastActivity}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="px-3 py-1 bg-water-50 text-water-600 rounded-lg hover:bg-water-100 flex items-center space-x-1"
                          onClick={() => openDiscussionChat(discussion)}
                        >
                          <i className="fas fa-comment-alt"></i>
                          <span>Chat</span>
                        </button>
                        <button className="text-gray-400 hover:text-gray-600">
                          <i className="fas fa-ellipsis-v"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Empty State */}
              {filteredDiscussions.filter(d => !d.pinned).length === 0 && (
                <div className="text-center py-12">
                  <i className="fas fa-comments text-4xl text-gray-300 mb-4"></i>
                  <h3 className="text-lg font-medium text-gray-900">No discussions found</h3>
                  <p className="text-gray-500 mt-1">Start a new discussion in this category</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      <dialog id="new-post-modal" className="rounded-lg max-w-2xl w-full p-0">
        <form onSubmit={handleSubmitPost} className="bg-white rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Start New Discussion</h3>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={newPost.category}
                onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500"
              >
                {categories.filter(c => c.id !== 'all').map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={newPost.title}
                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500"
                placeholder="Enter discussion title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                rows={6}
                value={newPost.content}
                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500"
                placeholder="Describe your suggestion or concern..."
              />
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => document.getElementById('new-post-modal').close()}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-water-500 text-white rounded-lg font-medium hover:bg-water-600"
            >
              Post Discussion
            </button>
          </div>
        </form>
      </dialog>

      {/* Discussion Chat Modal */}
      <dialog id="discussion-chat-modal" className="rounded-lg max-w-4xl w-full h-[80vh] p-0">
        {activeDiscussion && (
          <div className="flex flex-col h-full bg-white rounded-lg">
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${getCategoryColor(activeDiscussion.category)}`}>
                      {categories.find(c => c.id === activeDiscussion.category)?.name}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{activeDiscussion.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">Started by {activeDiscussion.author}</p>
                </div>
                <button 
                  onClick={() => document.getElementById('discussion-chat-modal').close()}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>

            {/* Original Post */}
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-water-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-user text-water-500"></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-800">{activeDiscussion.author}</span>
                    <span className="text-xs text-gray-500">Original Poster</span>
                  </div>
                  <p className="text-gray-700">{activeDiscussion.content}</p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                Discussion ({messages[activeDiscussion.id]?.length || 0} messages)
              </h4>
              
              {messages[activeDiscussion.id]?.length > 0 ? (
                <div className="space-y-4">
                  {messages[activeDiscussion.id].map((message) => (
                    <div key={message.id} className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.author === 'You' ? 'bg-water-100' : 'bg-gray-100'
                      }`}>
                        <i className={`fas fa-user text-xs ${
                          message.author === 'You' ? 'text-water-500' : 'text-gray-500'
                        }`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`font-medium ${
                            message.author === 'You' ? 'text-water-600' : 'text-gray-800'
                          }`}>
                            {message.author}
                          </span>
                          <span className="text-xs text-gray-500">{message.timestamp}</span>
                        </div>
                        <p className="text-gray-700">{message.content}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <button 
                            onClick={() => handleLikeMessage(activeDiscussion.id, message.id)}
                            className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-500"
                          >
                            <i className="fas fa-heart"></i>
                            <span>{message.likes}</span>
                          </button>
                          <button 
                            onClick={() => handleReplyToMessage(activeDiscussion.id, message.id)}
                            className="text-sm text-gray-500 hover:text-water-600"
                          >
                            Reply
                          </button>
                        </div>
                        
                        {/* Reply Input (conditional) */}
                        {replies[message.id] && (
                          <div className="mt-3 ml-6 border-l-2 border-gray-200 pl-4">
                            <textarea 
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="Write a reply..."
                              rows="2"
                            />
                            <div className="flex justify-end space-x-2 mt-2">
                              <button 
                                onClick={() => handleReplyToMessage(activeDiscussion.id, message.id)}
                                className="px-3 py-1 text-sm text-gray-600"
                              >
                                Cancel
                              </button>
                              <button className="px-3 py-1 bg-water-500 text-white text-sm rounded-lg">
                                Post Reply
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-comment-slash text-3xl text-gray-300 mb-3"></i>
                  <p className="text-gray-500">No messages yet. Start the discussion!</p>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(activeDiscussion.id)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500"
                />
                <button
                  onClick={() => handleSendMessage(activeDiscussion.id)}
                  disabled={!newMessage.trim()}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    newMessage.trim()
                      ? 'bg-water-500 text-white hover:bg-water-600'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send. Be respectful in your discussions.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default CommunityForum;