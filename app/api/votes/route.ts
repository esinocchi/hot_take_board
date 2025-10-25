import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { hotTakeId, voteType } = await request.json();

    if (!hotTakeId || !voteType) {
      return NextResponse.json(
        { error: 'Hot take ID and vote type are required' },
        { status: 400 }
      );
    }

    if (voteType !== 'like' && voteType !== 'dislike') {
      return NextResponse.json(
        { error: 'Vote type must be "like" or "dislike"' },
        { status: 400 }
      );
    }

    // First, try to delete any existing vote of this type for this hot take
    await supabase
      .from('votes')
      .delete()
      .eq('hot_take_id', hotTakeId)
      .eq('vote_type', voteType);

    // Then insert the new vote
    const { data, error } = await supabase
      .from('votes')
      .insert([{ hot_take_id: hotTakeId, vote_type: voteType }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error creating vote:', error);
    return NextResponse.json(
      { error: 'Failed to create vote' },
      { status: 500 }
    );
  }
}

