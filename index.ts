export interface User {
  id: string;
  name: string;
  avatar: string;
  coverPhoto?: string;
  bio?: string;
  location?: string;
  workplace?: string;
  followers: number;
  following: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: Date;
  likes: number;
  likedByMe: boolean;
  replies: Reply[];
}

export interface Reply {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: Date;
  likes: number;
  likedByMe: boolean;
}

export type ReactionType = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';

export interface Reaction {
  type: ReactionType;
  count: number;
  userReacted: boolean;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  images: string[];
  timestamp: Date;
  reactions: Record<ReactionType, number>;
  myReaction: ReactionType | null;
  comments: Comment[];
  shares: number;
  sharedByMe: boolean;
  privacy: 'public' | 'friends' | 'only_me';
  feeling?: string;
}
