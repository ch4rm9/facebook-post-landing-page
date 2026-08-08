import React, { useState, useRef } from 'react';
import { User, Post } from '../types';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

interface ProfilePageProps {
  currentUser: User;
  posts: Post[];
  onUpdatePost: (post: Post) => void;
  onDeletePost: (id: string) => void;
  onNewPost: (post: Post) => void;
  onUpdateUser: (user: User) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({
  currentUser,
  posts,
  onUpdatePost,
  onDeletePost,
  onNewPost,
  onUpdateUser,
}) => {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser.name);
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [editLocation, setEditLocation] = useState(currentUser.location || '');
  const [editWorkplace, setEditWorkplace] = useState(currentUser.workplace || '');
  const [activeTab, setActiveTab] = useState<'posts' | 'about' | 'friends' | 'photos'>('posts');
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const myPosts = posts.filter(p => p.userId === currentUser.id);

  const handleSaveProfile = () => {
    onUpdateUser({
      ...currentUser,
      name: editName,
      bio: editBio,
      location: editLocation,
      workplace: editWorkplace,
    });
    setIsEditingProfile(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ ...currentUser, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ ...currentUser, coverPhoto: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const photosPosts = posts.filter(p => p.userId === currentUser.id && p.images.length > 0);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Cover Photo */}
      <div className="relative h-52 md:h-72 rounded-b-xl overflow-hidden bg-gradient-to-br from-blue-400 to-purple-600 group">
        {currentUser.coverPhoto && (
          <img src={currentUser.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
        <button
          onClick={() => coverInputRef.current?.click()}
          className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 hover:bg-white text-gray-700 px-3 py-2 rounded-lg text-sm font-medium shadow transition"
        >
          <span>📷</span> কভার ফটো পরিবর্তন করুন
        </button>
        <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={handleCoverChange} />
      </div>

      {/* Profile Info */}
      <div className="bg-white shadow-sm px-4 md:px-8 pb-4">
        <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-16 mb-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute bottom-2 right-2 w-9 h-9 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center shadow transition"
            >
              <span className="text-lg">📷</span>
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>

          {/* Name and Stats */}
          <div className="flex-1 pb-2">
            {isEditingProfile ? (
              <input
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className="text-2xl font-bold border-b-2 border-blue-500 outline-none w-full"
              />
            ) : (
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{currentUser.name}</h1>
            )}
            <p className="text-gray-500 mt-1">{currentUser.bio || 'বায়ো যোগ করুন...'}</p>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span><strong>{currentUser.followers.toLocaleString()}</strong> <span className="text-gray-500">ফলোয়ার</span></span>
              <span><strong>{currentUser.following.toLocaleString()}</strong> <span className="text-gray-500">ফলো করছেন</span></span>
            </div>
          </div>

          {/* Edit Profile Button */}
          <div className="flex gap-2 self-end md:self-auto pb-2">
            {isEditingProfile ? (
              <>
                <button
                  onClick={handleSaveProfile}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
                >
                  ✅ সংরক্ষণ করুন
                </button>
                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm transition"
                >
                  বাতিল
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditingProfile(true)}
                className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm transition"
              >
                ✏️ প্রোফাইল সম্পাদনা করুন
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t flex overflow-x-auto">
          {[
            { id: 'posts', label: 'পোস্ট' },
            { id: 'about', label: 'সম্পর্কে' },
            { id: 'friends', label: 'বন্ধু' },
            { id: 'photos', label: 'ছবি' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-3 font-semibold text-sm border-b-2 transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4 px-4 pb-8">
        {activeTab === 'posts' && (
          <div className="grid md:grid-cols-3 gap-4">
            {/* Intro Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
                <h3 className="font-bold text-lg mb-3">পরিচিতি</h3>
                {isEditingProfile ? (
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500 block mb-1">বায়ো</label>
                      <textarea
                        value={editBio}
                        onChange={e => setEditBio(e.target.value)}
                        className="w-full border rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        rows={3}
                        placeholder="আপনার সম্পর্কে লিখুন..."
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-500 block mb-1">📍 অবস্থান</label>
                      <input
                        value={editLocation}
                        onChange={e => setEditLocation(e.target.value)}
                        className="w-full border rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="আপনার শহর..."
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-500 block mb-1">💼 কর্মস্থল</label>
                      <input
                        value={editWorkplace}
                        onChange={e => setEditWorkplace(e.target.value)}
                        className="w-full border rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="আপনার প্রতিষ্ঠান..."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {currentUser.bio && <p className="text-sm text-gray-700 text-center">{currentUser.bio}</p>}
                    {currentUser.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>📍</span> <span>{currentUser.location}</span>
                      </div>
                    )}
                    {currentUser.workplace && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>💼</span> <span>{currentUser.workplace}</span>
                      </div>
                    )}
                    {!isEditingProfile && (
                      <button onClick={() => setIsEditingProfile(true)} className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 mt-2 transition">
                        + তথ্য যোগ করুন
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Photos Preview */}
              {photosPosts.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-lg">ছবি</h3>
                    <button onClick={() => setActiveTab('photos')} className="text-sm text-blue-600 hover:underline">সব দেখুন</button>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {photosPosts.flatMap(p => p.images).slice(0, 9).map((img, i) => (
                      <div key={i} className="aspect-square rounded-lg overflow-hidden">
                        <img src={img} alt="" className="w-full h-full object-cover hover:opacity-90 transition cursor-pointer" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Posts */}
            <div className="md:col-span-2">
              <CreatePost currentUser={currentUser} onPost={onNewPost} />
              {myPosts.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                  <span className="text-5xl">📝</span>
                  <p className="text-gray-500 mt-3">আপনার কোনো পোস্ট নেই। প্রথম পোস্ট করুন!</p>
                </div>
              ) : (
                myPosts.map(post => (
                  <PostCard
                    key={post.id}
                    post={post}
                    currentUser={currentUser}
                    onUpdate={onUpdatePost}
                    onDelete={onDeletePost}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-2xl">
            <h3 className="font-bold text-xl mb-4">সম্পর্কে</h3>
            <div className="space-y-4">
              {[
                { icon: '📍', label: 'বর্তমান শহর', value: currentUser.location || 'তথ্য নেই' },
                { icon: '💼', label: 'কর্মস্থল', value: currentUser.workplace || 'তথ্য নেই' },
                { icon: '👥', label: 'ফলোয়ার', value: `${currentUser.followers.toLocaleString()} জন` },
                { icon: '➡️', label: 'ফলো করছেন', value: `${currentUser.following.toLocaleString()} জন` },
                { icon: '📝', label: 'মোট পোস্ট', value: `${myPosts.length}টি পোস্ট` },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                  <span className="text-2xl w-8">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="font-medium text-gray-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'friends' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-xl mb-4">বন্ধুরা</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { name: 'রাহেলা বেগম', avatar: 'https://i.pravatar.cc/150?img=47', mutual: 12 },
                { name: 'করিম সাহেব', avatar: 'https://i.pravatar.cc/150?img=12', mutual: 8 },
                { name: 'সুমাইয়া আক্তার', avatar: 'https://i.pravatar.cc/150?img=44', mutual: 23 },
                { name: 'মাহমুদ হাসান', avatar: 'https://i.pravatar.cc/150?img=8', mutual: 5 },
                { name: 'নাদিরা খানম', avatar: 'https://i.pravatar.cc/150?img=23', mutual: 17 },
                { name: 'রহিম মিয়া', avatar: 'https://i.pravatar.cc/150?img=15', mutual: 3 },
              ].map((friend, i) => (
                <div key={i} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition cursor-pointer">
                  <img src={friend.avatar} alt="" className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <p className="font-semibold text-sm">{friend.name}</p>
                    <p className="text-xs text-gray-500">{friend.mutual} জন পারস্পরিক বন্ধু</p>
                    <button className="w-full mt-2 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-medium transition">
                      বন্ধু
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-xl mb-4">ছবি</h3>
            {photosPosts.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-5xl">📷</span>
                <p className="text-gray-500 mt-3">কোনো ছবি নেই</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {photosPosts.flatMap(p => p.images).map((img, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover hover:opacity-90 transition cursor-pointer" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
