import React, { useState } from 'react';
import { User } from '../types';

interface RightSidebarProps {
  friends: User[];
  currentUser?: User;
}

const RightSidebar: React.FC<RightSidebarProps> = ({ friends }) => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<Record<string, { text: string; mine: boolean }[]>>({});
  const [messageInput, setMessageInput] = useState('');
  const [searchFriend, setSearchFriend] = useState('');

  const activeFriend = friends.find(f => f.id === activeChat);

  const sendMessage = () => {
    if (!messageInput.trim() || !activeChat) return;
    setChatMessages(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), { text: messageInput.trim(), mine: true }],
    }));
    setMessageInput('');

    // Simulate reply
    setTimeout(() => {
      const replies = ['ঠিক আছে! 😊', 'হ্যাঁ, বুঝলাম!', 'ধন্যবাদ ভাই!', 'আলহামদুলিল্লাহ!', 'শুভ কামনা 🌟'];
      setChatMessages(prev => ({
        ...prev,
        [activeChat]: [...(prev[activeChat] || []), { text: replies[Math.floor(Math.random() * replies.length)], mine: false }],
      }));
    }, 1500);
  };

  const filteredFriends = friends.filter(f =>
    f.name.toLowerCase().includes(searchFriend.toLowerCase())
  );

  return (
    <div className="w-64 flex-shrink-0 hidden lg:block">
      <div className="sticky top-16 pt-4 overflow-y-auto max-h-[calc(100vh-4rem)] pb-8 pl-2">
        {/* Sponsored */}
        <div className="mb-4">
          <p className="text-gray-500 font-semibold text-sm mb-2">স্পনসর্ড</p>
          <div className="rounded-xl overflow-hidden border border-gray-200 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-full h-32 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
              <span className="text-white text-3xl">🛍️</span>
            </div>
            <div className="p-3">
              <p className="font-semibold text-sm">বাংলাদেশ শপিং ফেস্ট</p>
              <p className="text-xs text-gray-500">সেরা ডিলস পেতে ক্লিক করুন</p>
            </div>
          </div>
        </div>

        <hr className="my-3 border-gray-200" />

        {/* Online Friends */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 font-semibold text-sm">বন্ধুরা</p>
            <div className="flex gap-1">
              <button className="p-1 hover:bg-gray-100 rounded-full">
                <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mb-2">
            <input
              type="text"
              placeholder="বন্ধু খুঁজুন..."
              className="w-full text-sm bg-gray-100 rounded-full px-3 py-1.5 outline-none"
              value={searchFriend}
              onChange={e => setSearchFriend(e.target.value)}
            />
          </div>

          {filteredFriends.map(friend => (
            <button
              key={friend.id}
              onClick={() => setActiveChat(activeChat === friend.id ? null : friend.id)}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 w-full text-left transition mb-0.5"
            >
              <div className="relative flex-shrink-0">
                <img src={friend.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-900 truncate">{friend.name}</p>
                <p className="text-xs text-green-500">অনলাইন</p>
              </div>
            </button>
          ))}

          <p className="text-xs text-gray-400 mt-2 px-2">আরো বন্ধু আছেন...</p>
        </div>

        {/* Chat Window */}
        {activeChat && activeFriend && (
          <div className="fixed bottom-0 right-72 w-72 bg-white rounded-t-xl shadow-2xl border border-gray-200 z-40">
            <div className="flex items-center justify-between p-3 bg-blue-600 rounded-t-xl text-white">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img src={activeFriend.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-blue-600"></span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{activeFriend.name}</p>
                  <p className="text-xs text-blue-100">সক্রিয় এখন</p>
                </div>
              </div>
              <button onClick={() => setActiveChat(null)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blue-700">
                ✕
              </button>
            </div>
            <div className="h-56 overflow-y-auto p-3 space-y-2 bg-gray-50">
              {(chatMessages[activeChat] || []).length === 0 && (
                <div className="text-center text-gray-400 text-sm mt-8">
                  <p className="text-3xl mb-2">{activeFriend.avatar.includes('pravatar') ? '👋' : '👋'}</p>
                  <p>{activeFriend.name} কে কিছু বলুন!</p>
                </div>
              )}
              {(chatMessages[activeChat] || []).map((msg, i) => (
                <div key={i} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${msg.mine ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-800'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-2 border-t flex items-center gap-2">
              <button className="text-gray-400 hover:text-gray-600 text-lg">😊</button>
              <input
                type="text"
                placeholder="বার্তা লিখুন..."
                className="flex-1 bg-gray-100 rounded-full px-3 py-2 text-sm outline-none"
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
              />
              <button onClick={sendMessage} className="text-blue-600 hover:text-blue-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RightSidebar;
