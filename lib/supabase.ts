import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type HotTake = {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
  likes: number;
  dislikes: number;
};

export type Vote = {
  id: string;
  hot_take_id: string;
  vote_type: 'like' | 'dislike';
  created_at: string;
};

