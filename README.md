# Fury Crochet E-commerce Store

A fully functional e-commerce website for handmade crochet products with Stripe payment integration.

## Features

- 🛍️ Product catalog with categories
- 🛒 Shopping cart functionality
- 💳 Stripe payment integration
- 📝 Custom request form
- 📱 Responsive design
- 🎨 Beautiful UI with Tailwind CSS
- 📷 Instagram integration

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Payment:** Stripe
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Stripe account (for payment processing)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Get your Stripe keys:
   - Sign up at https://stripe.com
   - Go to Developers > API keys
   - Copy your Publishable key and Secret key
   - Paste them in your `.env.local` file

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add your environment variables in Vercel settings
5. Deploy!

Vercel will automatically detect Next.js and configure everything.

## Environment Variables

Make sure to set these in your production environment:

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key
- `STRIPE_SECRET_KEY` - Your Stripe secret key
- `NEXT_PUBLIC_APP_URL` - Your production URL

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── cart/             # Shopping cart page
│   ├── catalog/          # Product catalog
│   ├── checkout/         # Checkout page
│   ├── custom-request/   # Custom request form
│   └── order-confirmation/ # Order success page
├── components/           # React components
├── data/                 # Product data
├── store/                # Zustand state management
├── types/                # TypeScript types
└── public/               # Static assets
```

## Customization

### Adding Products

Edit `data/products.ts` to add or modify products. Each product should have:
- Unique ID
- Name
- Description
- Price (in cents)
- Category
- Image URL
- Stock status

### Adding Product Images

Place product images in the `public/images/` directory and update the `imageUrl` field in your products.

### Styling

- Main colors are defined in `tailwind.config.js`
- Global styles in `app/globals.css`
- Component-specific styles use Tailwind utility classes

## Instagram Integration

The Instagram link is configured to: https://www.instagram.com/fury_crochet/

Update this in:
- `components/Header.tsx`
- `components/Footer.tsx`

## Support

For issues or questions, please open an issue on GitHub.

## License

MIT License - feel free to use this for your own projects!
