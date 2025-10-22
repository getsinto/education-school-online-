# St Haroon Online School Platform

A comprehensive online learning management system built with Next.js 14, TypeScript, and modern web technologies.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Authentication & Authorization**: Supabase Auth with role-based access control
- **Payment Integration**: Stripe, PayPal, and Razorpay support
- **File Management**: AWS S3 integration for secure file storage
- **AI Chatbot**: Google Gemini AI for intelligent student assistance
- **Email Service**: Resend integration for transactional emails
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Full TypeScript implementation with strict mode

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Icons**: Lucide React
- **Charts**: Recharts for analytics
- **Forms**: React Hook Form with Zod validation

### Backend
- **API**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: AWS S3
- **Email**: Resend
- **AI**: Google Gemini API

### Payment Gateways
- Stripe
- PayPal
- Razorpay

## 📁 Project Structure

```
st-haroon-school/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (dashboard)/       # Role-based dashboard pages
│   │   ├── api/               # API routes
│   │   └── ...
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Base UI components
│   │   ├── layouts/          # Layout components
│   │   ├── forms/            # Form components
│   │   └── ...
│   ├── lib/                   # Utility libraries
│   │   ├── supabase/         # Supabase client configurations
│   │   ├── payments/         # Payment gateway integrations
│   │   ├── s3/               # AWS S3 utilities
│   │   ├── gemini/           # AI chatbot integration
│   │   ├── email/            # Email service
│   │   └── utils/            # General utilities
│   ├── types/                 # TypeScript type definitions
│   ├── hooks/                 # Custom React hooks
│   ├── contexts/              # React contexts
│   └── middleware.ts          # Next.js middleware
├── public/                    # Static assets
├── supabase/                  # Supabase migrations and config
└── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- AWS account (for S3)
- Payment gateway accounts (Stripe, PayPal, Razorpay)
- Google AI Studio account (for Gemini API)
- Resend account (for emails)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd st-haroon-school
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure Environment Variables**
   
   Edit `.env.local` with your actual values:

   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # AWS S3
   AWS_ACCESS_KEY_ID=your_aws_access_key_id
   AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
   AWS_REGION=your_aws_region
   AWS_S3_BUCKET_NAME=your_s3_bucket_name

   # Stripe
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

   # PayPal
   PAYPAL_CLIENT_ID=your_paypal_client_id
   PAYPAL_CLIENT_SECRET=your_paypal_client_secret

   # Razorpay
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret

   # Resend
   RESEND_API_KEY=re_your_resend_api_key

   # Gemini AI
   GEMINI_API_KEY=your_gemini_api_key

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Database Setup**
   
   Set up your Supabase database with the complete schema:
   ```bash
   npm run db:setup
   ```
   
   This will:
   - Create all necessary tables with proper relationships
   - Set up Row Level Security (RLS) policies
   - Create database functions and triggers
   - Add sample data for testing

6. **Verify Database Setup**
   ```bash
   npm run db:verify
   ```

7. **Generate Database Types**
   ```bash
   npm run db:generate
   ```

7. **Start Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run db:setup` - Set up complete database schema
- `npm run db:verify` - Verify database setup
- `npm run db:generate` - Generate TypeScript types from schema
- `npm run db:seed` - Create sample data for testing
- `npm run db:migrate` - Run database migrations (Supabase CLI)
- `npm run db:reset` - Reset database (Supabase CLI)

## 🏗 Architecture

### Authentication Flow
1. Users register/login through Supabase Auth
2. Middleware checks authentication status
3. Role-based route protection
4. JWT tokens for API authentication

### Payment Flow
1. Course selection and checkout
2. Payment gateway integration (Stripe/PayPal/Razorpay)
3. Payment confirmation and enrollment
4. Email notifications

### File Upload Flow
1. Client-side file validation
2. AWS S3 presigned URL generation
3. Direct upload to S3
4. Database record creation

### AI Chatbot Flow
1. User message processing
2. Context-aware prompt generation
3. Gemini AI response generation
4. Response formatting and delivery

## 🔧 Configuration

### Tailwind CSS Theme
The project uses a custom Tailwind configuration with:
- Primary color: Blue (#2563EB)
- Secondary color: Purple (#7C3AED)
- Custom fonts: Inter (body), Poppins (headings)
- Custom animations and components

### TypeScript Configuration
- Strict mode enabled
- Path aliases configured
- Custom type definitions

### Middleware Configuration
- Authentication checks
- Role-based route protection
- API rate limiting
- Security headers

## 🚀 Deployment

### AWS Amplify (Recommended)
1. Connect your repository to AWS Amplify
2. Configure environment variables
3. Set up build settings
4. Deploy automatically on push

### Vercel
1. Connect repository to Vercel
2. Configure environment variables
3. Deploy with zero configuration

### Manual Deployment
1. Build the project: `npm run build`
2. Upload to your hosting provider
3. Configure environment variables
4. Start the application: `npm start`

## 🔒 Security Features

- JWT-based authentication
- Role-based access control
- API rate limiting
- Input validation with Zod
- CSRF protection
- Secure headers configuration
- File upload validation

## 📊 Monitoring & Analytics

- User activity tracking
- Course progress analytics
- Payment transaction monitoring
- Error logging and reporting
- Performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@stharoonschool.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- Tailwind CSS for the styling system
- All contributors and supporters
