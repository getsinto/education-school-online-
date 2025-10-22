import Razorpay from 'razorpay'
import crypto from 'crypto'

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error('Razorpay credentials are not set in environment variables')
}

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

export interface CreateRazorpayOrderParams {
  amount: number
  currency: string
  courseId: string
  userId: string
  receipt?: string
}

export async function createRazorpayOrder({
  amount,
  currency,
  courseId,
  userId,
  receipt,
}: CreateRazorpayOrderParams) {
  try {
    const options = {
      amount: Math.round(amount * 100), // Convert to paise (smallest currency unit)
      currency: currency.toUpperCase(),
      receipt: receipt || `course_${courseId}_${Date.now()}`,
      notes: {
        courseId,
        userId,
      },
    }

    const order = await razorpay.orders.create(options)

    return {
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
    }
  } catch (error) {
    console.error('Razorpay order creation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Order creation failed',
    }
  }
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  try {
    const body = orderId + '|' + paymentId
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest('hex')

    return expectedSignature === signature
  } catch (error) {
    console.error('Razorpay signature verification failed:', error)
    return false
  }
}

export async function fetchRazorpayPayment(paymentId: string) {
  try {
    const payment = await razorpay.payments.fetch(paymentId)
    
    return {
      success: true,
      payment,
    }
  } catch (error) {
    console.error('Razorpay payment fetch failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment fetch failed',
    }
  }
}

export async function createRazorpayRefund(
  paymentId: string,
  amount?: number,
  notes?: Record<string, string>
) {
  try {
    const refundData: any = {
      payment_id: paymentId,
    }

    if (amount) {
      refundData.amount = Math.round(amount * 100) // Convert to paise
    }

    if (notes) {
      refundData.notes = notes
    }

    const refund = await razorpay.payments.refund(paymentId, refundData)

    return {
      success: true,
      refund,
    }
  } catch (error) {
    console.error('Razorpay refund creation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Refund creation failed',
    }
  }
}