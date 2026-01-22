export interface Task {
  id: string;
  title: string;
  description?: string;
  durationMinutes: number;
  icon?: string;
  completed: boolean;
  type: 'focus' | 'step' | 'breakdown';
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  type: 'theme' | 'mascot';
  owned: boolean;
  equipped?: boolean;
}

export interface UserState {
  coins: number;
  streak: number;
  mood: 'brain-dead' | 'okay' | 'hyperfocus' | null;
}
