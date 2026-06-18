export interface Roomie {
  id: string;
  name: string;
  points: number;
  avatarUrl: string;
  isCurrentUser?: boolean;
}

export type ConsensusStatus = 'APPROVED' | 'PENDING' | 'DENIED';

export interface SkipRequest {
  id: string;
  choreId: string;
  choreTitle: string;
  cost: number;
  consensus: Record<string, ConsensusStatus>;
}

export interface Chore {
  id: string;
  title: string;
  dueText: string;
  assignedToId: string;
  reward: number;
  icon: string;
  category: string;
  isPriority: boolean;
  isCompleted: boolean;
  skipRequestId?: string; // If skipped, links to the skip request
}

export interface LedgerEntry {
  id: string;
  title: string;
  amount: number;
  payerId: string;
  date: string;
  isPaid: boolean;
}

export interface Bylaw {
  id: string;
  title: string;
  description: string;
  votes: number;
  addedById: string;
  date: string;
  isActive: boolean;
}
