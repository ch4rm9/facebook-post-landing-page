import { useState } from 'react';
import Navbar from './components/Navbar';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
import ProfilePage from './components/ProfilePage';
import StoriesBar from './components/StoriesBar';
import { Post, User } from './types';
import { currentUser as initUser, initialPosts, sampleFriends } from './data/initialData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [currentUser, setCurrentUser] = useState<User>(initUser);

  const handleNewPost = (post: Post) => {
    setPosts(prev => [post, ...prev]);
  };

  const handleUpdatePost = (updated: Post) => {
    setPosts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const handleDeletePost = (id: string) => {
    if (window.confirm('আপনি কি সত্যিই এই পোস্টটি মুছে ফেলতে চান?')) {
      setPosts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleUpdateUser = (user: User) => {
    setCurrentUser(user);
    // Update posts that belong to current user
    setPosts(prev => prev.map(p =>
      p.userId === currentUser.id
        ? { ...p, userName: user.name, userAvatar: user.avatar }
        : p
    ));
  };

  const renderPage = () => {
    if (activePage === 'profile') {
      return (
        <ProfilePage
          currentUser={currentUser}
          posts={posts}
          onUpdatePost={handleUpdatePost}
          onDeletePost={handleDeletePost}
          onNewPost={handleNewPost}
          onUpdateUser={handleUpdateUser}
        />
      );
    }

    if (activePage === 'friends') {
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">বন্ধু সুপারিশ</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              ...sampleFriends,
              { id: 'f5', name: 'নাদিরা খানম', avatar: 'https://i.pravatar.cc/150?img=23', followers: 445, following: 120 },
              { id: 'f6', name: 'রহিম মিয়া', avatar: 'https://i.pravatar.cc/150?img=15', followers: 234, following: 87 },
              { id: 'f7', name: 'ফারজানা ইসলাম', avatar: 'https://i.pravatar.cc/150?img=32', followers: 1823, following: 445 },
              { id: 'f8', name: 'তানভীর আহমেদ', avatar: 'https://i.pravatar.cc/150?img=3', followers: 678, following: 210 },
            ].map((friend) => (
              <div key={friend.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
                <div className="h-24 bg-gradient-to-br from-blue-400 to-purple-500">
                  <img src={friend.avatar} alt="" className="w-full h-full object-cover opacity-60" />
                </div>
                <div className="p-3 text-center -mt-8">
                  <img src={friend.avatar} alt="" className="w-16 h-16 rounded-full object-cover border-4 border-white mx-auto shadow" />
                  <p className="font-semibold text-sm mt-2">{friend.name}</p>
                  <p className="text-xs text-gray-500">{friend.followers} জন ফলোয়ার</p>
                  <button className="w-full mt-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition">
                    + বন্ধু যোগ করুন
                  </button>
                  <button className="w-full mt-1 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition">
                    বাদ দিন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activePage === 'saved') {
      const savedPosts = posts.filter(p => p.reactions.like > 20 || p.reactions.love > 10);
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🔖 সেভ করা পোস্ট</h2>
          {savedPosts.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center shadow-sm border">
              <span className="text-5xl">🔖</span>
              <p className="text-gray-500 mt-3">কোনো সেভ করা পোস্ট নেই</p>
            </div>
          ) : savedPosts.map(post => (
            <PostCard key={post.id} post={post} currentUser={currentUser} onUpdate={handleUpdatePost} onDelete={handleDeletePost} />
          ))}
        </div>
      );
    }

    if (activePage === 'videos') {
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🎬 ভিডিও</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'বাংলাদেশের প্রাকৃতিক সৌন্দর্য', views: '12K', thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400' },
              { title: 'রান্নার রেসিপি - বিরিয়ানি', views: '8.5K', thumb: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400' },
              { title: 'ভ্রমণ গাইড - কক্সবাজার', views: '25K', thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400' },
              { title: 'অনুপ্রেরণামূলক বক্তৃতা', views: '45K', thumb: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400' },
            ].map((video, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition cursor-pointer">
                <div className="relative">
                  <img src={video.thumb} alt="" className="w-full h-44 object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition">
                    <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-3xl ml-1">▶️</span>
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">2:34</span>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm">{video.title}</p>
                  <p className="text-xs text-gray-500 mt-1">👁️ {video.views} বার দেখা হয়েছে</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activePage === 'marketplace') {
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🛍️ মার্কেটপ্লেস</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: 'Samsung Galaxy S23', price: '৳৬৫,০০০', location: 'ঢাকা', emoji: '📱' },
              { name: 'ল্যাপটপ Dell Inspiron', price: '৳৪৫,০০০', location: 'চট্টগ্রাম', emoji: '💻' },
              { name: 'হ্যান্ডমেড শাড়ি', price: '৳৩,৫০০', location: 'রাজশাহী', emoji: '👗' },
              { name: 'বাইসাইকেল - Phoenix', price: '৳১২,০০০', location: 'সিলেট', emoji: '🚲' },
              { name: 'বই সংগ্রহ', price: '৳৫০০', location: 'ঢাকা', emoji: '📚' },
              { name: 'ফ্রিজ - Walton', price: '৳৩২,০০০', location: 'কুমিল্লা', emoji: '❄️' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition cursor-pointer">
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-5xl">
                  {item.emoji}
                </div>
                <div className="p-3">
                  <p className="font-bold text-blue-600">{item.price}</p>
                  <p className="font-medium text-sm mt-0.5">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-1">📍 {item.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activePage === 'memories') {
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">📅 স্মৃতি</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <span className="text-6xl">🕐</span>
            <h3 className="text-xl font-bold mt-4">আজকের স্মৃতি</h3>
            <p className="text-gray-500 mt-2">১ বছর আগে এই দিনে আপনি একটি পোস্ট করেছিলেন</p>
            <div className="mt-4 border rounded-xl overflow-hidden">
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 h-32 flex items-center justify-center text-white text-4xl">
                📸
              </div>
              <div className="p-4 text-left">
                <p className="font-semibold">আজকে নতুন জায়গা আবিষ্কার করলাম!</p>
                <p className="text-sm text-gray-500 mt-1">১ বছর আগে · 🌍 সবাই</p>
              </div>
            </div>
            <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
              শেয়ার করুন
            </button>
          </div>
        </div>
      );
    }

    if (activePage === 'groups') {
      return (
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🏘️ গ্রুপ</h2>
          <div className="space-y-3">
            {[
              { name: 'বাংলাদেশ ফটোগ্রাফি ক্লাব', members: '12.4K', type: 'পাবলিক', emoji: '📸' },
              { name: 'রান্নাঘর - বাংলাদেশী রেসিপি', members: '45.2K', type: 'পাবলিক', emoji: '🍛' },
              { name: 'বই পড়ার আসর', members: '8.7K', type: 'প্রাইভেট', emoji: '📚' },
              { name: 'টেকনোলজি বাংলাদেশ', members: '23.1K', type: 'পাবলিক', emoji: '💻' },
            ].map((group, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4 hover:shadow-md transition">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  {group.emoji}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{group.name}</p>
                  <p className="text-sm text-gray-500">{group.type} গ্রুপ · {group.members} সদস্য</p>
                </div>
                <button className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-medium transition flex-shrink-0">
                  যোগ দিন
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Default: Home Feed
    return (
      <div className="max-w-2xl mx-auto px-4">
        <StoriesBar currentUser={currentUser} friends={sampleFriends} />
        <CreatePost currentUser={currentUser} onPost={handleNewPost} />
        {posts.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center shadow-sm border">
            <span className="text-5xl">📭</span>
            <p className="text-gray-500 mt-3">কোনো পোস্ট নেই। প্রথম পোস্ট করুন!</p>
          </div>
        ) : (
          posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onUpdate={handleUpdatePost}
              onDelete={handleDeletePost}
            />
          ))
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 font-[Noto_Sans_Bengali,system-ui,sans-serif]">
      <Navbar
        currentUser={currentUser}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="pt-14">
        {activePage === 'profile' ? (
          <div className="max-w-screen-xl mx-auto">
            {renderPage()}
          </div>
        ) : (
          <div className="max-w-screen-xl mx-auto flex gap-4 px-4 py-4">
            <LeftSidebar
              currentUser={currentUser}
              activePage={activePage}
              setActivePage={setActivePage}
            />
            <main className="flex-1 min-w-0">
              {renderPage()}
            </main>
            <RightSidebar
              friends={sampleFriends}
              currentUser={currentUser}
            />
          </div>
        )}
      </div>
    </div>
  );
}
