import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to Our Store
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Monolithic E-Commerce Application
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Shop Now
          </Link>
          <Link href="/profile" className="border border-gray-300 px-6 py-3 rounded-lg">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
