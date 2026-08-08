import React, { useState, useRef } from 'react';
import { User, Post } from '../types';

interface CreatePostProps {
  currentUser: User;
  onPost: (post: Post) => void;
}

const feelings = [
  { emoji: '😊', label: 'আনন্দিত' },
  { emoji: '😢', label: 'দুঃখিত' },
  { emoji: '😡', label: 'রাগান্বিত' },
  { emoji: '😍', label: 'প্রেমময়' },
  { emoji: '😂', label: 'হাসিখুশি' },
  { emoji: '😴', label: 'ক্লান্ত' },
  { emoji: '🤔', label: 'ভাবছি' },
  { emoji: '💪', label: 'অনুপ্রাণিত' },
  { emoji: '🎉', label: 'উৎসবমুখর' },
  { emoji: '🙏', label: 'কৃতজ্ঞ' },
];

const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onPost }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState<'public' | 'friends' | 'only_me'>('public');
  const [selectedFeeling, setSelectedFeeling] = useState<string | undefined>(undefined);
  const [showFeelings, setShowFeelings] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const privacyOptions = [
    { value: 'public', label: 'সবাই', icon: '🌍' },
    { value: 'friends', label: 'বন্ধু', icon: '👥' },
    { value: 'only_me', label: 'শুধু আমি', icon: '🔒' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setSelectedImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePost = async () => {
    if (!content.trim() && selectedImages.length === 0) return;
    setIsPosting(true);
    await new Promise(r => setTimeout(r, 800));

    const newPost: Post = {
      id: `post_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: content.trim(),
      images: selectedImages,
      timestamp: new Date(),
      reactions: { like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 },
      myReaction: null,
      comments: [],
      shares: 0,
      sharedByMe: false,
      privacy,
      feeling: selectedFeeling,
    };

    onPost(newPost);
    setContent('');
    setSelectedImages([]);
    setSelectedFeeling(undefined);
    setIsExpanded(false);
    setIsPosting(false);
  };

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
      {/* Top row */}
      <div className="flex items-center gap-3">
        <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
        <button
          className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2.5 text-left text-gray-500 text-sm transition"
          onClick={() => { setIsExpanded(true); setTimeout(() => textareaRef.current?.focus(), 100); }}
        >
          {currentUser.name}, আপনি কী ভাবছেন?
        </button>
      </div>

      {/* Expanded */}
      {isExpanded && (
        <div className="mt-4">
          {selectedFeeling && (
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
              <span>অনুভব করছি:</span>
              <span className="font-medium text-gray-700">{selectedFeeling}</span>
            </div>
          )}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={autoResize}
            placeholder={`${currentUser.name}, আপনি কী ভাবছেন?`}
            className="w-full resize-none outline-none text-gray-800 text-lg placeholder-gray-400 min-h-[80px] max-h-60"
            style={{ overflow: 'hidden' }}
          />

          {/* Image preview */}
          {selectedImages.length > 0 && (
            <div className={`grid gap-2 mt-3 ${selectedImages.length === 1 ? 'grid-cols-1' : selectedImages.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {selectedImages.map((img, i) => (
                <div key={i} className="relative rounded-lg overflow-hidden aspect-square">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-2 right-2 w-7 h-7 bg-black/70 text-white rounded-full flex items-center justify-center hover:bg-black transition"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          <hr className="my-3" />

          {/* Post options */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1 flex-wrap">
              {/* Image upload */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-green-600 transition"
              >
                <span className="text-lg">🖼️</span>
                <span className="hidden sm:block">ছবি/ভিডিও</span>
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />

              {/* Feeling */}
              <div className="relative">
                <button
                  onClick={() => setShowFeelings(!showFeelings)}
                  className="flex items-center gap-1.5 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-yellow-600 transition"
                >
                  <span className="text-lg">😊</span>
                  <span className="hidden sm:block">অনুভূতি</span>
                </button>
                {showFeelings && (
                  <div className="absolute bottom-12 left-0 bg-white rounded-xl shadow-2xl border p-3 w-56 z-20">
                    <p className="text-xs text-gray-500 font-medium mb-2 px-1">অনুভূতি বেছে নিন</p>
                    <div className="grid grid-cols-2 gap-1">
                      {feelings.map((f, i) => (
                        <button
                          key={i}
                          onClick={() => { setSelectedFeeling(`${f.emoji} ${f.label}`); setShowFeelings(false); }}
                          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg text-sm"
                        >
                          <span>{f.emoji}</span>
                          <span>{f.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Location */}
              <button className="flex items-center gap-1.5 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-red-500 transition">
                <span className="text-lg">📍</span>
                <span className="hidden sm:block">স্থান</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Privacy */}
              <div className="relative">
                <button
                  onClick={() => setShowPrivacy(!showPrivacy)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition"
                >
                  <span>{privacyOptions.find(p => p.value === privacy)?.icon}</span>
                  <span>{privacyOptions.find(p => p.value === privacy)?.label}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showPrivacy && (
                  <div className="absolute bottom-10 right-0 bg-white rounded-xl shadow-2xl border p-2 w-40 z-20">
                    {privacyOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { setPrivacy(opt.value as any); setShowPrivacy(false); }}
                        className={`w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm ${privacy === opt.value ? 'bg-blue-50 text-blue-600 font-medium' : ''}`}
                      >
                        <span>{opt.icon}</span>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Cancel & Post */}
              <button
                onClick={() => { setIsExpanded(false); setContent(''); setSelectedImages([]); }}
                className="px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
              >
                বাতিল
              </button>
              <button
                onClick={handlePost}
                disabled={!content.trim() && selectedImages.length === 0}
                className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition ${
                  content.trim() || selectedImages.length > 0
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isPosting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    পোস্ট হচ্ছে...
                  </span>
                ) : 'পোস্ট করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom quick actions (collapsed state) */}
      {!isExpanded && (
        <div className="flex items-center justify-around mt-3 pt-3 border-t">
          <button onClick={() => { setIsExpanded(true); fileInputRef.current?.click(); }} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-green-600 transition flex-1 justify-center">
            <span className="text-lg">🖼️</span>
            <span>ছবি/ভিডিও</span>
          </button>
          <button onClick={() => { setIsExpanded(true); setShowFeelings(true); }} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-yellow-600 transition flex-1 justify-center">
            <span className="text-lg">😊</span>
            <span>অনুভূতি</span>
          </button>
          <button onClick={() => setIsExpanded(true)} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-red-500 transition flex-1 justify-center">
            <span className="text-lg">📍</span>
            <span>স্থান</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
