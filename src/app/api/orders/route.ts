import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// GET /api/orders - Get all orders (admin) or user's orders
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('id');
    const all = searchParams.get('all'); // For admin
    
    // Get single order
    if (orderId) {
      const order = await db.order.findFirst({
        where: { id: orderId },
        include: {
          items: true,
        },
      });
      
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }
      
      return NextResponse.json({
        ...order,
        items: order.items.map((item) => ({
          ...item,
          selectedColor: JSON.parse(item.selectedColor),
        })),
      });
    }
    
    // Get all orders (admin)
    if (all === 'true') {
      const orders = await db.order.findMany({
        include: {
          items: true,
        },
        orderBy: { createdAt: 'desc' },
      });
      
      return NextResponse.json(
        orders.map((order) => ({
          ...order,
          items: order.items.map((item) => ({
            ...item,
            selectedColor: JSON.parse(item.selectedColor),
          })),
        }))
      );
    }
    
    return NextResponse.json([]);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

// POST /api/orders - Create a new order (checkout)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, shippingInfo, paymentMethod, subtotal, shipping, tax, total, guestId } = body;
    
    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }
    
    // For guest orders, we create without userId
    const order = await db.order.create({
      data: {
        userId: 'guest-' + (guestId || Date.now()),
        status: 'PENDING',
        total: total || subtotal,
        subtotal: subtotal || total,
        shipping: shipping || 0,
        tax: tax || 0,
        shippingName: shippingInfo?.name,
        shippingEmail: shippingInfo?.email,
        shippingPhone: shippingInfo?.phone,
        shippingAddress: shippingInfo?.address,
        shippingCity: shippingInfo?.city,
        shippingState: shippingInfo?.state,
        shippingZip: shippingInfo?.zip,
        shippingCountry: shippingInfo?.country,
        paymentMethod: paymentMethod || 'pending',
        items: {
          create: items.map((item: { productId: string | null; name: string; image: string; quantity: number; price: number; selectedSize: string; selectedColor: { name: string; hex: string } }) => ({
            productId: item.productId,
            productName: item.name,
            productImage: item.image,
            quantity: item.quantity,
            price: item.price,
            selectedSize: item.selectedSize,
            selectedColor: JSON.stringify(item.selectedColor),
          })),
        },
      },
      include: { items: true },
    });
    
    return NextResponse.json({
      success: true,
      orderId: order.id,
      order: {
        ...order,
        items: order.items.map((item) => ({
          ...item,
          selectedColor: JSON.parse(item.selectedColor),
        })),
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

// PUT /api/orders - Update order status (admin only)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, paymentId, paidAt } = body;
    
    if (!id) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
    }
    
    const updateData: Record<string, unknown> = {};
    if (status) updateData.status = status;
    if (paymentId) updateData.paymentId = paymentId;
    if (paidAt) updateData.paidAt = new Date(paidAt);
    
    const order = await db.order.update({
      where: { id },
      data: updateData,
      include: { items: true },
    });
    
    return NextResponse.json({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        selectedColor: JSON.parse(item.selectedColor),
      })),
    });
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
