// PayPal SDK integration for server-side operations

interface PayPalConfig {
  clientId: string
  clientSecret: string
  environment: 'sandbox' | 'live'
}

class PayPalClient {
  private config: PayPalConfig
  private baseUrl: string
  private accessToken: string | null = null
  private tokenExpiry: number = 0

  constructor() {
    this.config = {
      clientId: process.env.PAYPAL_CLIENT_ID || '',
      clientSecret: process.env.PAYPAL_CLIENT_SECRET || '',
      environment: (process.env.PAYPAL_ENVIRONMENT as 'sandbox' | 'live') || 'sandbox',
    }

    if (!this.config.clientId || !this.config.clientSecret) {
      throw new Error('PayPal credentials are not set in environment variables')
    }

    this.baseUrl = this.config.environment === 'sandbox' 
      ? 'https://api-m.sandbox.paypal.com'
      : 'https://api-m.paypal.com'
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken
    }

    try {
      const auth = Buffer.from(`${this.config.clientId}:${this.config.clientSecret}`).toString('base64')
      
      const response = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=client_credentials',
      })

      if (!response.ok) {
        throw new Error(`PayPal auth failed: ${response.statusText}`)
      }

      const data = await response.json()
      this.accessToken = data.access_token
      this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000 // Refresh 1 minute early

      return this.accessToken!
    } catch (error) {
      console.error('PayPal authentication failed:', error)
      throw error
    }
  }

  async createOrder(amount: number, currency: string, courseId: string, userId: string) {
    try {
      const accessToken = await this.getAccessToken()

      const orderData = {
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: currency.toUpperCase(),
            value: amount.toFixed(2),
          },
          custom_id: `course_${courseId}_user_${userId}`,
        }],
        application_context: {
          return_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
          cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`,
        },
      }

      const response = await fetch(`${this.baseUrl}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        throw new Error(`PayPal order creation failed: ${response.statusText}`)
      }

      const order = await response.json()
      
      return {
        success: true,
        orderId: order.id,
        approvalUrl: order.links.find((link: any) => link.rel === 'approve')?.href,
      }
    } catch (error) {
      console.error('PayPal order creation failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Order creation failed',
      }
    }
  }

  async captureOrder(orderId: string) {
    try {
      const accessToken = await this.getAccessToken()

      const response = await fetch(`${this.baseUrl}/v2/checkout/orders/${orderId}/capture`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`PayPal order capture failed: ${response.statusText}`)
      }

      const captureData = await response.json()
      
      return {
        success: captureData.status === 'COMPLETED',
        status: captureData.status,
        captureData,
      }
    } catch (error) {
      console.error('PayPal order capture failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Order capture failed',
      }
    }
  }

  async refundPayment(captureId: string, amount?: number, currency?: string) {
    try {
      const accessToken = await this.getAccessToken()

      const refundData: any = {}
      if (amount && currency) {
        refundData.amount = {
          value: amount.toFixed(2),
          currency_code: currency.toUpperCase(),
        }
      }

      const response = await fetch(`${this.baseUrl}/v2/payments/captures/${captureId}/refund`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(refundData),
      })

      if (!response.ok) {
        throw new Error(`PayPal refund failed: ${response.statusText}`)
      }

      const refund = await response.json()
      
      return {
        success: true,
        refund,
      }
    } catch (error) {
      console.error('PayPal refund failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Refund failed',
      }
    }
  }
}

export const paypalClient = new PayPalClient()