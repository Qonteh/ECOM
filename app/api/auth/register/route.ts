import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

// In production, use a real database
const users = new Map();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, password, region, role } = body;

    if (!name || !email || !phone || !password || !region) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    if (users.has(email.toLowerCase())) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const newUser = {
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      phone,
      role: role || 'buyer',
      location: region,
      verified: false,
      createdAt: new Date().toISOString(),
    };

    // Store user (in production, hash password and store in database)
    users.set(email.toLowerCase(), { ...newUser, password });

    return NextResponse.json({
      user: newUser,
      message: 'Registration successful',
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
