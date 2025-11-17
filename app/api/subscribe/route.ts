import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Log to server console (placeholder for now)
    console.log('New email subscription:', email);
    console.log('Timestamp:', new Date().toISOString());

    // TODO: Replace this section with your email provider integration
    // Examples:
    // - ConvertKit: await fetch('https://api.convertkit.com/v3/forms/{form_id}/subscribe', ...)
    // - Mailchimp: await fetch('https://{dc}.api.mailchimp.com/3.0/lists/{list_id}/members', ...)
    // - Resend: await fetch('https://api.resend.com/emails', ...)
    
    // For now, just simulate success
    // In production, you would:
    // 1. Call your email provider's API
    // 2. Handle their response
    // 3. Return appropriate success/error messages

    return NextResponse.json(
      { 
        success: true, 
        message: 'Successfully subscribed!',
        email: email 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'An error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

