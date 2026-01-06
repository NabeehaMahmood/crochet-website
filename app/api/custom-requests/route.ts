import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const requestData = await req.json();
    
    // In a production app, save this to a database
    console.log('Custom request received:', requestData);
    
    // Here you would:
    // 1. Save request to database
    // 2. Send confirmation email to customer
    // 3. Notify admin
    
    return NextResponse.json({ 
      success: true, 
      requestId: `REQ-${Date.now()}`,
      message: 'Custom request submitted successfully' 
    });
  } catch (error) {
    console.error('Error processing custom request:', error);
    return NextResponse.json(
      { error: 'Error processing request' },
      { status: 500 }
    );
  }
}
