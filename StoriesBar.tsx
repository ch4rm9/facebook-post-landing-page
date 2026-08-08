import React, { useState } from 'react';
import { User } from '../types';

interface StoriesBarProps {
  currentUser: User;
  friends: User[];
}

const StoriesBar: React.FC<StoriesBarProps> = ({ currentUser, friends }) => {
  const [viewingStory, setViewingStory] = useState<{ user: User; color: string } | null>(null);

  const colors = [
    'from-pink-500 to-red-500',
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-yellow-500 to-orange-500',
  ];

  const storyTexts = [
    'আজকের সকালটা দারুণ! ☀️',
    'বন্ধুদের সাথে মজায় আছি 🎉',
    'নতুন জায়গায় ভ্রমণ 🌍',
    'সুন্দর একটা দিন কাটলো 🌸',
  ];

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {/* Add Story */}
        <div className="flex-shrink-0 w-28 h-44 relative rounded-xl overflow-hidden cursor-pointer shadow-sm border border-gray-200 hover:shadow-md transition group">
          <img src={currentUser.avatar} alt="" className="w-full h-3/4 object-cover" />
          <div className="bg-white h-1/4 flex items-center justify-center">
            <p className="text-xs font-semibold text-gray-700 text-center leading-tight px-1">স্টোরি তৈরি করুন</p>
          </div>
          <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-blue-600 rounded-full border-4 border-white flex items-center justify-center text-white font-bold text-xl shadow group-hover:bg-blue-700 transition">
            +
          </div>
        </div>

        {/* Friends Stories */}
        {friends.map((friend, i) => (
          <div
            key={friend.id}
            className="flex-shrink-0 w-28 h-44 relative rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition group"
            onClick={() => setViewingStory({ user: friend, color: colors[i % colors.length] })}
          >
            <div className={`absolute inset-0 bg-gradient-to-b ${colors[i % colors.length]} opacity-80`} />
            <div className="absolute inset-0 flex flex-col justify-between p-2">
              <div className="w-10 h-10 rounded-full border-3 border-blue-500 border-[3px] overflow-hidden">
                <img src={friend.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white text-xs font-semibold drop-shadow">{friend.name.split(' ')[0]}</p>
                <p className="text-white/80 text-[10px] mt-0.5">{storyTexts[i % storyTexts.length]}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Extra dummy stories */}
        {[
          { name: 'নাদিরা', avatar: 'https://i.pravatar.cc/150?img=23', color: 'from-orange-400 to-pink-500' },
          { name: 'রহিম', avatar: 'https://i.pravatar.cc/150?img=15', color: 'from-teal-400 to-blue-500' },
        ].map((s, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-28 h-44 relative rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition"
            onClick={() => setViewingStory({ user: { id: `extra_${i}`, name: s.name, avatar: s.avatar, followers: 0, following: 0 }, color: s.color })}
          >
            <div className={`absolute inset-0 bg-gradient-to-b ${s.color} opacity-80`} />
            <div className="absolute inset-0 flex flex-col justify-between p-2">
              <div className="w-10 h-10 rounded-full border-[3px] border-blue-500 overflow-hidden">
                <img src={s.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="text-white text-xs font-semibold drop-shadow">{s.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Story Viewer */}
      {viewingStory && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
          onClick={() => setViewingStory(null)}
        >
          <div
            className="relative w-80 h-[500px] rounded-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className={`absolute inset-0 bg-gradient-to-b ${viewingStory.color}`} />
            <div className="absolute top-4 left-0 right-0 flex gap-1 px-4">
              <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full animate-[progress_5s_linear_forwards]" style={{ width: '100%', animation: 'progress 5s linear forwards' }} />
              </div>
            </div>
            <div className="absolute top-8 left-4 flex items-center gap-2">
              <img src={viewingStory.user.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
              <div>
                <p className="text-white font-semibold text-sm">{viewingStory.user.name}</p>
                <p className="text-white/70 text-xs">এইমাত্র</p>
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white text-xl font-bold text-center px-8 drop-shadow-lg">
                {storyTexts[Math.floor(Math.random() * storyTexts.length)]}
              </p>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                <input type="text" placeholder="রিপ্লাই পাঠান..." className="flex-1 bg-transparent text-white placeholder-white/70 outline-none text-sm" />
                <button className="text-white text-lg">❤️</button>
                <button className="text-white text-lg">✉️</button>
              </div>
            </div>
          </div>
          <button
            className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300"
            onClick={() => setViewingStory(null)}
          >
            ✕
          </button>
        </div>
      )}

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </>
  );
};

export default StoriesBar;
