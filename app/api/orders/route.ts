import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const orderData = await req.json();
    
    // In a production app, save this to a database
    console.log('Order received:', orderData);
    
    // For now, we'll return success
    // The order is saved client-side in the checkout process
    
    return NextResponse.json({ 
      success: true, 
      orderId: `ORD-${Date.now()}`,
      message: 'Order placed successfully' 
    });
  } catch (error) {
    console.error('Error processing order:', error);
    return NextResponse.json(
      { error: 'Error processing order' },
      { status: 500 }
    );
  }
}
