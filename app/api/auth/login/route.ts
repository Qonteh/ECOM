import { NextRequest, NextResponse } from 'next/server';

// Demo users database (in production, use a real database)
const users = new Map([
  ['buyer@demo.com', {
    id: 'demo-buyer',
    email: 'buyer@demo.com',
    name: 'John Buyer',
    password: 'demo123',
    role: 'buyer',
    verified: true,
    createdAt: new Date().toISOString(),
  }],
  ['seller@demo.com', {
    id: 'demo-seller',
    email: 'seller@demo.com',
    name: 'Mary Seller',
    password: 'demo123',
    role: 'seller',
    verified: true,
    location: 'Dar es Salaam',
    phone: '+255 123 456 789',
    createdAt: new Date().toISOString(),
  }],
  ['dev@demo.com', {
    id: 'demo-dev',
    email: 'dev@demo.com',
    name: 'Admin User',
    password: 'demo123',
    role: 'developer',
    verified: true,
    createdAt: new Date().toISOString(),
  }],
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = users.get(email.toLowerCase());

    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      user: userWithoutPassword,
      message: 'Login successful',
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
