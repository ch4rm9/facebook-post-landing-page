import React, { useState, useRef } from 'react';
import { Post, Comment, ReactionType, User } from '../types';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onUpdate: (post: Post) => void;
  onDelete: (postId: string) => void;
}

const reactions: { type: ReactionType; emoji: string; label: string; color: string }[] = [
  { type: 'like', emoji: '👍', label: 'লাইক', color: 'text-blue-600' },
  { type: 'love', emoji: '❤️', label: 'ভালোবাসা', color: 'text-red-500' },
  { type: 'haha', emoji: '😂', label: 'হাহা', color: 'text-yellow-500' },
  { type: 'wow', emoji: '😮', label: 'ওয়াও', color: 'text-yellow-500' },
  { type: 'sad', emoji: '😢', label: 'দুঃখিত', color: 'text-yellow-500' },
  { type: 'angry', emoji: '😡', label: 'রাগান্বিত', color: 'text-orange-500' },
];

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return 'এইমাত্র';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} মিনিট আগে`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ঘন্টা আগে`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} দিন আগে`;
  return new Date(date).toLocaleDateString('bn-BD');
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onUpdate, onDelete }) => {
  const [showReactions, setShowReactions] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [showReplyBox, setShowReplyBox] = useState<Record<string, boolean>>({});
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [showShareModal, setShowShareModal] = useState(false);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const [showAllComments, setShowAllComments] = useState(false);
  const reactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalReactions = Object.values(post.reactions).reduce((a, b) => a + b, 0);
  const topReactions = reactions
    .filter(r => post.reactions[r.type] > 0)
    .sort((a, b) => post.reactions[b.type] - post.reactions[a.type])
    .slice(0, 3);

  const myReactionData = reactions.find(r => r.type === post.myReaction);

  const handleReaction = (type: ReactionType) => {
    const updatedPost = { ...post };
    if (post.myReaction === type) {
      updatedPost.reactions = { ...post.reactions, [type]: Math.max(0, post.reactions[type] - 1) };
      updatedPost.myReaction = null;
    } else {
      if (post.myReaction) {
        updatedPost.reactions = { ...post.reactions, [post.myReaction]: Math.max(0, post.reactions[post.myReaction] - 1) };
      }
      updatedPost.reactions = { ...updatedPost.reactions, [type]: (updatedPost.reactions[type] || 0) + 1 };
      updatedPost.myReaction = type;
    }
    setShowReactions(false);
    onUpdate(updatedPost);
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: `c_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text: commentText.trim(),
      timestamp: new Date(),
      likes: 0,
      likedByMe: false,
      replies: [],
    };
    onUpdate({ ...post, comments: [...post.comments, newComment] });
    setCommentText('');
  };

  const handleLikeComment = (commentId: string) => {
    const updated = post.comments.map(c => {
      if (c.id === commentId) {
        return { ...c, likes: c.likedByMe ? c.likes - 1 : c.likes + 1, likedByMe: !c.likedByMe };
      }
      return c;
    });
    onUpdate({ ...post, comments: updated });
  };

  const handleReply = (commentId: string) => {
    const text = replyText[commentId];
    if (!text?.trim()) return;
    const updated = post.comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          replies: [...c.replies, {
            id: `r_${Date.now()}`,
            userId: currentUser.id,
            userName: currentUser.name,
            userAvatar: currentUser.avatar,
            text: text.trim(),
            timestamp: new Date(),
            likes: 0,
            likedByMe: false,
          }],
        };
      }
      return c;
    });
    onUpdate({ ...post, comments: updated });
    setReplyText(prev => ({ ...prev, [commentId]: '' }));
    setShowReplyBox(prev => ({ ...prev, [commentId]: false }));
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const confirmShare = () => {
    if (!post.sharedByMe) {
      onUpdate({ ...post, shares: post.shares + 1, sharedByMe: true });
    }
    setShowShareModal(false);
    alert('পোস্টটি সফলভাবে শেয়ার করা হয়েছে! 🎉');
  };

  const handleEdit = () => {
    onUpdate({ ...post, content: editContent });
    setIsEditing(false);
  };

  const deleteComment = (commentId: string) => {
    onUpdate({ ...post, comments: post.comments.filter(c => c.id !== commentId) });
  };

  const privacyIcon = post.privacy === 'public' ? '🌍' : post.privacy === 'friends' ? '👥' : '🔒';
  const privacyLabel = post.privacy === 'public' ? 'সবাই' : post.privacy === 'friends' ? 'বন্ধু' : 'শুধু আমি';

  const visibleComments = showAllComments ? post.comments : post.comments.slice(-2);

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 overflow-hidden">
        {/* Post Header */}
        <div className="flex items-start justify-between p-4">
          <div className="flex items-center gap-3">
            <img src={post.userAvatar} alt={post.userName} className="w-10 h-10 rounded-full object-cover cursor-pointer" />
            <div>
              <div className="flex items-center gap-1 flex-wrap">
                <p className="font-semibold text-gray-900 cursor-pointer hover:underline">{post.userName}</p>
                {post.feeling && (
                  <span className="text-gray-500 text-sm"> — অনুভব করছি {post.feeling}</span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <span>{timeAgo(post.timestamp)}</span>
                <span>·</span>
                <span title={privacyLabel}>{privacyIcon}</span>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-500"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
            {showMenu && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowMenu(false)} />
                <div className="absolute right-0 top-10 bg-white rounded-xl shadow-2xl border w-44 z-40 p-1">
                  {post.userId === currentUser.id ? (
                    <>
                      <button onClick={() => { setIsEditing(true); setShowMenu(false); }} className="w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm">
                        ✏️ সম্পাদনা করুন
                      </button>
                      <button onClick={() => { onDelete(post.id); setShowMenu(false); }} className="w-full flex items-center gap-2 p-2.5 hover:bg-red-50 text-red-500 rounded-lg text-sm">
                        🗑️ মুছে ফেলুন
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm">
                        🚫 লুকান
                      </button>
                      <button className="w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm">
                        ⚠️ রিপোর্ট করুন
                      </button>
                      <button className="w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm">
                        🔕 আনফলো করুন
                      </button>
                    </>
                  )}
                  <button onClick={() => { navigator.clipboard?.writeText(window.location.href); setShowMenu(false); }} className="w-full flex items-center gap-2 p-2.5 hover:bg-gray-100 rounded-lg text-sm">
                    🔗 লিংক কপি করুন
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Edit Mode */}
        {isEditing ? (
          <div className="px-4 pb-3">
            <textarea
              value={editContent}
              onChange={e => setEditContent(e.target.value)}
              className="w-full border border-blue-300 rounded-lg p-3 text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 resize-none min-h-[100px]"
            />
            <div className="flex gap-2 mt-2">
              <button onClick={handleEdit} className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                সংরক্ষণ করুন
              </button>
              <button onClick={() => { setIsEditing(false); setEditContent(post.content); }} className="px-4 py-1.5 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                বাতিল
              </button>
            </div>
          </div>
        ) : (
          /* Post Content */
          post.content && (
            <div className="px-4 pb-3">
              <p className="text-gray-800 text-[15px] leading-relaxed whitespace-pre-wrap">{post.content}</p>
            </div>
          )
        )}

        {/* Images */}
        {post.images.length > 0 && (
          <div className={`grid gap-0.5 ${post.images.length === 1 ? '' : post.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {post.images.map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden cursor-pointer relative ${post.images.length === 1 ? 'max-h-96' : 'aspect-square'}`}
                onClick={() => setExpandedImage(img)}
              >
                <img src={img} alt="" className="w-full h-full object-cover hover:brightness-95 transition" />
              </div>
            ))}
          </div>
        )}

        {/* Reaction & Share Count */}
        {(totalReactions > 0 || post.shares > 0 || post.comments.length > 0) && (
          <div className="flex items-center justify-between px-4 py-2 text-gray-500 text-sm">
            <div className="flex items-center gap-1">
              {topReactions.map(r => (
                <span key={r.type} className="text-base">{r.emoji}</span>
              ))}
              {totalReactions > 0 && <span>{totalReactions}</span>}
            </div>
            <div className="flex items-center gap-3">
              {post.comments.length > 0 && (
                <button onClick={() => setShowComments(!showComments)} className="hover:underline">
                  {post.comments.length} কমেন্ট
                </button>
              )}
              {post.shares > 0 && <span>{post.shares} শেয়ার</span>}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="border-t border-gray-100 px-2 py-1">
          <div className="flex items-center">
            {/* Like Button */}
            <div
              className="relative flex-1"
              onMouseEnter={() => { reactionTimer.current = setTimeout(() => setShowReactions(true), 600); }}
              onMouseLeave={() => { if (reactionTimer.current) clearTimeout(reactionTimer.current); setShowReactions(false); }}
            >
              <button
                onClick={() => handleReaction(post.myReaction || 'like')}
                className={`flex items-center justify-center gap-2 w-full py-2 hover:bg-gray-100 rounded-lg text-sm font-medium transition ${myReactionData ? myReactionData.color : 'text-gray-600'}`}
              >
                <span className="text-lg">{myReactionData ? myReactionData.emoji : '👍'}</span>
                <span>{myReactionData ? myReactionData.label : 'লাইক'}</span>
              </button>

              {/* Reaction Picker */}
              {showReactions && (
                <div className="absolute bottom-12 left-0 bg-white rounded-full shadow-2xl border px-2 py-1.5 flex gap-1 z-20">
                  {reactions.map(r => (
                    <button
                      key={r.type}
                      onClick={() => handleReaction(r.type)}
                      title={r.label}
                      className="text-2xl hover:scale-125 transition-transform cursor-pointer p-1"
                    >
                      {r.emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Comment Button */}
            <button
              onClick={() => { setShowComments(!showComments); }}
              className="flex items-center justify-center gap-2 flex-1 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-600 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>কমেন্ট</span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className={`flex items-center justify-center gap-2 flex-1 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium transition ${post.sharedByMe ? 'text-green-600' : 'text-gray-600'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span>{post.sharedByMe ? 'শেয়ার হয়েছে' : 'শেয়ার'}</span>
            </button>
          </div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="border-t border-gray-100 px-4 py-3">
            {/* View more comments */}
            {post.comments.length > 2 && !showAllComments && (
              <button onClick={() => setShowAllComments(true)} className="text-sm font-semibold text-gray-500 hover:underline mb-2 block">
                আরো {post.comments.length - 2}টি কমেন্ট দেখুন
              </button>
            )}

            {/* Comments list */}
            <div className="space-y-3">
              {visibleComments.map(comment => (
                <div key={comment.id}>
                  <div className="flex items-start gap-2">
                    <img src={comment.userAvatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl px-3 py-2 inline-block max-w-full">
                        <p className="font-semibold text-sm">{comment.userName}</p>
                        <p className="text-sm text-gray-800">{comment.text}</p>
                      </div>
                      <div className="flex items-center gap-3 mt-1 ml-2 text-xs text-gray-500">
                        <span>{timeAgo(comment.timestamp)}</span>
                        <button
                          onClick={() => handleLikeComment(comment.id)}
                          className={`font-semibold hover:text-gray-700 ${comment.likedByMe ? 'text-blue-600' : ''}`}
                        >
                          {comment.likedByMe ? 'লাইক দেওয়া হয়েছে' : 'লাইক'}
                        </button>
                        {comment.likes > 0 && <span>👍 {comment.likes}</span>}
                        <button
                          onClick={() => setShowReplyBox(prev => ({ ...prev, [comment.id]: !prev[comment.id] }))}
                          className="font-semibold hover:text-gray-700"
                        >
                          রিপ্লাই
                        </button>
                        {comment.userId === currentUser.id && (
                          <button onClick={() => deleteComment(comment.id)} className="hover:text-red-500">মুছুন</button>
                        )}
                      </div>

                      {/* Replies */}
                      {comment.replies.length > 0 && (
                        <div className="mt-2 ml-2 space-y-2">
                          {comment.replies.map(reply => (
                            <div key={reply.id} className="flex items-start gap-2">
                              <img src={reply.userAvatar} alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                              <div>
                                <div className="bg-gray-100 rounded-2xl px-3 py-2 inline-block">
                                  <p className="font-semibold text-sm">{reply.userName}</p>
                                  <p className="text-sm text-gray-800">{reply.text}</p>
                                </div>
                                <div className="flex items-center gap-3 mt-1 ml-2 text-xs text-gray-500">
                                  <span>{timeAgo(reply.timestamp)}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Box */}
                      {showReplyBox[comment.id] && (
                        <div className="flex items-center gap-2 mt-2 ml-2">
                          <img src={currentUser.avatar} alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                          <div className="flex-1 flex items-center bg-gray-100 rounded-full overflow-hidden px-3">
                            <input
                              type="text"
                              placeholder="রিপ্লাই লিখুন..."
                              className="flex-1 bg-transparent text-sm outline-none py-2"
                              value={replyText[comment.id] || ''}
                              onChange={e => setReplyText(prev => ({ ...prev, [comment.id]: e.target.value }))}
                              onKeyDown={e => { if (e.key === 'Enter') handleReply(comment.id); }}
                            />
                            <button onClick={() => handleReply(comment.id)} className="text-blue-600 font-medium text-sm ml-2">
                              পাঠান
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Comment Input */}
            <div className="flex items-center gap-2 mt-3">
              <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1 flex items-center bg-gray-100 rounded-full overflow-hidden px-4">
                <input
                  type="text"
                  placeholder="কমেন্ট লিখুন..."
                  className="flex-1 bg-transparent text-sm outline-none py-2.5"
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleComment(); }}
                />
                <div className="flex items-center gap-1.5 ml-2">
                  <button className="text-gray-400 hover:text-gray-600 text-lg">😊</button>
                  <button className="text-gray-400 hover:text-gray-600 text-lg">📷</button>
                  <button onClick={handleComment} className="text-blue-500 hover:text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Image Lightbox */}
      {expandedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setExpandedImage(null)}
        >
          <img src={expandedImage} alt="" className="max-w-full max-h-full object-contain rounded-lg" />
          <button
            className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300"
            onClick={() => setExpandedImage(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold mb-2">পোস্ট শেয়ার করুন</h3>
            <p className="text-gray-500 text-sm mb-4">এই পোস্টটি আপনার টাইমলাইনে শেয়ার করতে চান?</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { icon: '📰', label: 'নিজের টাইমলাইনে' },
                { icon: '👥', label: 'বন্ধুর টাইমলাইনে' },
                { icon: '💬', label: 'মেসেজে পাঠান' },
                { icon: '🔗', label: 'লিংক কপি করুন' },
              ].map((opt, i) => (
                <button key={i} onClick={confirmShare} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">
                  <span className="text-xl">{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setShowShareModal(false)} className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">
              বাতিল
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PostCard;
