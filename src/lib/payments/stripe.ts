import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-09-30.clover',
})

export interface CreatePaymentIntentParams {
  amount: number
  currency: string
  courseId: string
  userId: string
  metadata?: Record<string, string>
}

export async function createPaymentIntent({
  amount,
  currency,
  courseId,
  userId,
  metadata = {},
}: CreatePaymentIntentParams) {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: currency.toLowerCase(),
      metadata: {
        courseId,
        userId,
        ...metadata,
      },
      automatic_payment_methods: {
        enabled: true,
      },
    })

    return {
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    }
  } catch (error) {
    console.error('Stripe payment intent creation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment intent creation failed',
    }
  }
}

export async function confirmPayment(paymentIntentId: string) {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)
    
    return {
      success: paymentIntent.status === 'succeeded',
      status: paymentIntent.status,
      paymentIntent,
    }
  } catch (error) {
    console.error('Stripe payment confirmation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment confirmation failed',
    }
  }
}

export async function createRefund(paymentIntentId: string, amount?: number) {
  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined,
    })

    return {
      success: true,
      refund,
    }
  } catch (error) {
    console.error('Stripe refund creation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Refund creation failed',
    }
  }
}