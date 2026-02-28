import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// POST /api/newsletter - Subscribe to newsletter
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;
    
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }
    
    // Check if already subscribed
    const existing = await db.newsletter.findUnique({
      where: { email },
    });
    
    if (existing) {
      return NextResponse.json({ message: 'Already subscribed!' });
    }
    
    await db.newsletter.create({
      data: { email },
    });
    
    return NextResponse.json({ success: true, message: 'Successfully subscribed!' });
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

// GET /api/newsletter - Get all subscribers (admin)
export async function GET() {
  try {
    const subscribers = await db.newsletter.findMany({
      orderBy: { createdAt: 'desc' },
    });
    
    return NextResponse.json(subscribers);
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
  }
}
