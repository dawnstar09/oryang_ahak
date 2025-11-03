export interface User {
  uid: string;
  email: string;
  name: string;
  displayName?: string;
  points: number;
  purchasedGoods: string[];
  attendance: string[];
  createdAt: Date;
}

export interface Word {
  id: string;
  word: string;
  meaning: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GameResult {
  userId: string;
  score: number;
  gameType: 'bingo' | 'column';
  completedAt: Date;
  pointsEarned: number;
}

export interface Goods {
  id: string;
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
  description: string;
}

export interface Column {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: Date;
  questions: ColumnQuestion[];
}

export interface ColumnQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface VocabularyUpSession {
  id: string;
  classRoom: string;
  startTime: Date;
  endTime: Date;
  participants: string[];
  isActive: boolean;
}
