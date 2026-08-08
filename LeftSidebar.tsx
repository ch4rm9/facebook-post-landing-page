import React from 'react';
import { User } from '../types';

interface LeftSidebarProps {
  currentUser: User;
  activePage: string;
  setActivePage: (page: string) => void;
}

const menuItems = [
  { id: 'home', icon: '🏠', label: 'হোম' },
  { id: 'profile', icon: '👤', label: 'প্রোফাইল' },
  { id: 'friends', icon: '👥', label: 'বন্ধু' },
  { id: 'saved', icon: '🔖', label: 'সেভ করা' },
  { id: 'groups', icon: '🏘️', label: 'গ্রুপ' },
  { id: 'videos', icon: '🎬', label: 'ভিডিও' },
  { id: 'marketplace', icon: '🛍️', label: 'মার্কেটপ্লেস' },
  { id: 'memories', icon: '📅', label: 'স্মৃতি' },
];

const shortcuts = [
  { name: 'পরিবার 👨‍👩‍👧‍👦', members: '12 জন সদস্য' },
  { name: 'বন্ধুদের আড্ডা 🎊', members: '47 জন সদস্য' },
  { name: 'ফটোগ্রাফি ক্লাব 📸', members: '234 জন সদস্য' },
];

const LeftSidebar: React.FC<LeftSidebarProps> = ({ currentUser, activePage, setActivePage }) => {
  return (
    <div className="w-64 flex-shrink-0 hidden md:block">
      <div className="sticky top-16 pt-4 overflow-y-auto max-h-[calc(100vh-4rem)] pb-8 pr-2">
        {/* Profile */}
        <button
          onClick={() => setActivePage('profile')}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200 w-full text-left mb-1 transition"
        >
          <img src={currentUser.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
          <span className="font-semibold text-gray-900">{currentUser.name}</span>
        </button>

        {/* Menu Items */}
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center gap-3 p-2 rounded-xl w-full text-left mb-0.5 transition ${
              activePage === item.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-200 text-gray-700'
            }`}
          >
            <span className="text-2xl w-9 h-9 flex items-center justify-center bg-gray-100 rounded-full">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}

        <hr className="my-3 border-gray-200" />

        {/* Shortcuts */}
        <div>
          <p className="text-gray-500 font-semibold text-sm px-2 mb-2">শর্টকাট</p>
          {shortcuts.map((s, i) => (
            <button key={i} className="flex items-center gap-3 p-2 rounded-xl w-full text-left hover:bg-gray-200 transition mb-0.5">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                {s.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900">{s.name}</p>
                <p className="text-xs text-gray-500">{s.members}</p>
              </div>
            </button>
          ))}
        </div>

        <hr className="my-3 border-gray-200" />
        <p className="text-xs text-gray-400 px-2">গোপনীয়তা · শর্তাবলী · বিজ্ঞাপন · সম্পর্কে · MyBook © 2024</p>
      </div>
    </div>
  );
};

export default LeftSidebar;
