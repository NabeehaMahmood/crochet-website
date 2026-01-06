import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-12">
          <div className="text-6xl mb-6">✅</div>
          <h1 className="text-4xl font-bold text-primary mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-700 mb-6">
            Thank you for your order! We've received your payment.
          </p>
          <p className="text-gray-600 mb-8">
            You will receive an email confirmation shortly with your order details and tracking information once your item ships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalog" className="btn-primary">
              Continue Shopping
            </Link>
            <Link href="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
