import React, { useState } from 'react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User;
  activePage: string;
  setActivePage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentUser, activePage, setActivePage }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const notifications = [
    { id: 1, text: 'রাহেলা বেগম আপনার পোস্টে লাইক দিয়েছেন', time: '২ মিনিট আগে', read: false },
    { id: 2, text: 'করিম সাহেব আপনার পোস্টে কমেন্ট করেছেন', time: '১৫ মিনিট আগে', read: false },
    { id: 3, text: 'সুমাইয়া আক্তার আপনার পোস্ট শেয়ার করেছেন', time: '১ ঘন্টা আগে', read: true },
    { id: 4, text: 'মাহমুদ হাসান আপনাকে ফলো করেছেন', time: '৩ ঘন্টা আগে', read: true },
  ];

  const messages = [
    { id: 1, from: 'রাহেলা বেগম', avatar: 'https://i.pravatar.cc/150?img=47', text: 'কেমন আছেন?', time: '৫ মিনিট', unread: 2 },
    { id: 2, from: 'করিম সাহেব', avatar: 'https://i.pravatar.cc/150?img=12', text: 'ধন্যবাদ পোস্টের জন্য', time: '৩০ মিনিট', unread: 0 },
    { id: 3, from: 'মাহমুদ হাসান', avatar: 'https://i.pravatar.cc/150?img=8', text: 'ভালো থাকবেন!', time: '২ ঘন্টা', unread: 1 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md h-14">
      <div className="max-w-screen-xl mx-auto px-3 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl cursor-pointer"
            onClick={() => setActivePage('home')}>
            M
          </div>
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="MyBook খুঁজুন..."
              className="bg-transparent outline-none text-sm w-40"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Center Nav */}
        <div className="flex items-center gap-1">
          {[
            { id: 'home', icon: '🏠', label: 'হোম' },
            { id: 'friends', icon: '👥', label: 'বন্ধু' },
            { id: 'profile', icon: '👤', label: 'প্রোফাইল' },
            { id: 'videos', icon: '🎬', label: 'ভিডিও' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center justify-center w-12 md:w-20 lg:w-28 h-12 rounded-lg transition-all ${
                activePage === item.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs hidden lg:block">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Messages */}
          <div className="relative">
            <button
              onClick={() => { setShowMessages(!showMessages); setShowNotifications(false); setShowMenu(false); }}
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition relative"
            >
              <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/>
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
            </button>
            {showMessages && (
              <div className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                <div className="p-4 border-b">
                  <h3 className="font-bold text-lg">বার্তা</h3>
                </div>
                {messages.map(msg => (
                  <div key={msg.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer">
                    <div className="relative">
                      <img src={msg.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{msg.from}</p>
                      <p className="text-gray-500 text-xs truncate">{msg.text}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">{msg.time}</p>
                      {msg.unread > 0 && (
                        <span className="bg-blue-600 text-white text-xs rounded-full px-1.5">{msg.unread}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowMessages(false); setShowMenu(false); }}
              className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition relative"
            >
              <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">2</span>
            </button>
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                <div className="p-4 border-b flex justify-between items-center">
                  <h3 className="font-bold text-lg">বিজ্ঞপ্তি</h3>
                  <button className="text-blue-600 text-sm hover:underline">সব পড়া হয়েছে</button>
                </div>
                {notifications.map(notif => (
                  <div key={notif.id} className={`flex items-start gap-3 p-3 hover:bg-gray-50 cursor-pointer ${!notif.read ? 'bg-blue-50' : ''}`}>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                      🔔
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{notif.text}</p>
                      <p className={`text-xs mt-1 ${!notif.read ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>{notif.time}</p>
                    </div>
                    {!notif.read && <span className="w-2.5 h-2.5 bg-blue-600 rounded-full flex-shrink-0 mt-1"></span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => { setShowMenu(!showMenu); setShowNotifications(false); setShowMessages(false); }}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-600 hover:opacity-90 transition"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-12 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 p-2">
                <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer" onClick={() => { setActivePage('profile'); setShowMenu(false); }}>
                  <img src={currentUser.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{currentUser.name}</p>
                    <p className="text-sm text-gray-500">প্রোফাইল দেখুন</p>
                  </div>
                </div>
                <hr className="my-2" />
                {[
                  { icon: '⚙️', label: 'সেটিংস' },
                  { icon: '🌙', label: 'ডার্ক মোড' },
                  { icon: '❓', label: 'সাহায্য' },
                  { icon: '🚪', label: 'লগ আউট' },
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg text-left">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close */}
      {(showNotifications || showMessages || showMenu) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowNotifications(false); setShowMessages(false); setShowMenu(false); }} />
      )}
    </nav>
  );
};

export default Navbar;
