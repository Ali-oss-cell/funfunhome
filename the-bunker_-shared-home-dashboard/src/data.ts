import { Roomie, Chore, SkipRequest, LedgerEntry, Bylaw } from './types';

export const INITIAL_ROOMIES: Roomie[] = [
  {
    id: 'roomie-alex',
    name: 'ALEX',
    points: 850,
    avatarUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLshiYUIbE_yOxhCbdmuWAgiGrbpDemR70MFeg-FyNM0MHKqsJyeUU6qS4mrDjkXqQ5ZVvrlO7-0hBIgzM9ZoWHl5mMQKtpWmzkQFXmWpInY59oCQ0syTLMFU2b8URB-M9KzQbjoqvmVl_9HMkzEjSmvhrFv8_lbhLw8fJntxvT4-u4zJ9kB9wN60RrGPRvOWkXAm78oLE5kyhSR9g5pb_O2Q3zZ__E7WnETsk_A3dQtffNkxS-mEN3FTg',
    isCurrentUser: true,
  },
  {
    id: 'roomie-jordan',
    name: 'JORDAN',
    points: 1200,
    avatarUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLt294o8qPDi8hTsdtijWv8lryA72gAS44ovHbODe35vwGoGLaLFjQ7CfLjMDjqhQRlvIyX5rHLLwQicuT_7Pfqr1FFb2UuRwO0kulEYiFSJ9Z69a8gEvH4wMJtTesn-Qt_uSouKHpk6b_XXB3fplNVuJZYz_NtqRiL1DEaoAxlLF8ot3bBFScnBc_RVp_-Cb1lBC_WABSgaTnSojBHgiPCvlSqp0d7kmXYXtFmTHcEIxzWDex7zUuzlOA',
  },
  {
    id: 'roomie-casey',
    name: 'CASEY',
    points: 420,
    avatarUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLsswy9Ij03hjHifh0gvFFINRZjnc0OwQQC5b2-tft9zfO9gDfL_ridc1rpANETyIoWcs-ELMQP-KJTIbmuVHzZpPRhU6NiK8ds11Z8vcosTJMSRkPNJK4k4QENDCU1s2F3sN7berlKr92vK_n5h3vYKZJKpffy0-Xjjg_BuwLZvskBDKZK6r7v7TtdlK2w4rePYGqFsvRQyJfj8hNV80QGhRu9HB_q_SgPmomD5g-13STz3-5SGmI24Hg',
  },
  {
    id: 'roomie-sam',
    name: 'SAM',
    points: 680,
    avatarUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLuG_OEL0msEaXg9YB-UFOogja_DHFkIUquHInnEkvfQYmqqo4amtbA_khqtWFtcxpy3vFXU4OkIqhH5yyH8GYVTU2wfOoQIA8vNUNmEegrVtTuna-T4yQRVxfWgU33gpsW5TmOt7BE36hZRYfP0h0uZAIiaIrzZ_c6I0lyB-MvC_0xS8Dghyv0SNAJ4MB2MmP4ZK4ySl548GCqBsPJxoHGh3h6EWm-1jOhKxtQejT7E-cirDpiMUCPPDA',
  }
];

export const INITIAL_CHORES: Chore[] = [
  {
    id: 'chore-1',
    title: 'CLEAN THE BATHROOM',
    dueText: 'Due in 4h',
    assignedToId: 'roomie-alex',
    reward: 150,
    icon: 'schedule',
    category: 'Daily routine',
    isPriority: true,
    isCompleted: false,
    skipRequestId: 'skip-1'
  },
  {
    id: 'chore-2',
    title: 'BUY GROCERIES',
    dueText: 'Weekly Run',
    assignedToId: 'roomie-jordan',
    reward: 200,
    icon: 'shopping_cart',
    category: 'Weekly Run',
    isPriority: false,
    isCompleted: false
  },
  {
    id: 'chore-3',
    title: 'TAKE OUT RECYCLING',
    dueText: 'Due in 1d',
    assignedToId: 'roomie-casey',
    reward: 80,
    icon: 'delete',
    category: 'Daily routine',
    isPriority: false,
    isCompleted: false
  },
  {
    id: 'chore-4',
    title: 'MOP LIVING ROOM',
    dueText: 'Due in 3d',
    assignedToId: 'roomie-sam',
    reward: 180,
    icon: 'mop',
    category: 'Weekly Clean',
    isPriority: false,
    isCompleted: false
  }
];

export const INITIAL_SKIP_REQUESTS: SkipRequest[] = [
  {
    id: 'skip-1',
    choreId: 'chore-1',
    choreTitle: 'CLEAN THE BATHROOM',
    cost: 500,
    consensus: {
      'roomie-alex': 'APPROVED',
      'roomie-jordan': 'PENDING',
      'roomie-sam': 'DENIED'
    }
  }
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'bill-1',
    title: 'Internet Fiber connection',
    amount: 60.00,
    payerId: 'roomie-jordan',
    date: '2026-06-01',
    isPaid: false
  },
  {
    id: 'bill-2',
    title: 'Electricity & Gas bill (May)',
    amount: 880.00,
    payerId: 'roomie-alex',
    date: '2026-06-04',
    isPaid: false
  },
  {
    id: 'bill-3',
    title: 'Water utilities (Quarterly)',
    amount: 300.00,
    payerId: 'roomie-casey',
    date: '2026-06-05',
    isPaid: false
  },
  {
    id: 'bill-4',
    title: 'House Cleaning detergents',
    amount: 45.00,
    payerId: 'roomie-alex',
    date: '2026-05-28',
    isPaid: true
  }
];

export const INITIAL_BYLAWS: Bylaw[] = [
  {
    id: 'rule-1',
    title: 'No loud music after 11:00 PM',
    description: 'Keep bass levels low on weekdays and late nights to avoid neighbor complaints.',
    votes: 4,
    addedById: 'roomie-jordan',
    date: '2026-03-12',
    isActive: true
  },
  {
    id: 'rule-2',
    title: 'Wash plates immediately after eating',
    description: 'Do not leave any dishes or pans in the kitchen sink overnight.',
    votes: 3,
    addedById: 'roomie-alex',
    date: '2026-04-01',
    isActive: true
  },
  {
    id: 'rule-3',
    title: 'Visitor policy (Max 3 days)',
    description: 'Guests can stay up to 3 consecutive days. Long stays require prior approval by all roomates.',
    votes: 4,
    addedById: 'roomie-casey',
    date: '2026-04-18',
    isActive: true
  },
  {
    id: 'rule-4',
    title: 'Friday night house bonding party',
    description: 'At least twice a month, do some drinks or board games to keep team chemistry high!',
    votes: 2,
    addedById: 'roomie-sam',
    date: '2026-05-02',
    isActive: true
  }
];
