import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Modular Architecture POC
      </h1>
      <p className="text-lg mb-8 text-gray-600">
        This is a proof of concept demonstrating Modular Architecture with
        feature-based modules.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md border">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Products Module
          </h2>
          <p className="text-gray-600 mb-6">
            Browse through our product catalog and view detailed information
            about each product.
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Products
          </Link>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border">
          <h2 className="text-2xl font-semibold mb-4 text-green-600">
            Profile Module
          </h2>
          <p className="text-gray-600 mb-6">
            Manage your user profile, view and edit your personal information.
          </p>
          <Link
            href="/profile"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            View Profile
          </Link>
        </div>
      </div>

      <div className="mt-12 p-6 bg-gray-100 rounded-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Architecture Features</h3>
        <ul className="text-left text-gray-700 space-y-2">
          <li>✅ Feature-based module organization</li>
          <li>✅ Self-contained components and services</li>
          <li>✅ Shared components and utilities</li>
          <li>✅ Clear separation of concerns</li>
          <li>✅ Maintainable and scalable structure</li>
        </ul>
      </div>
    </div>
  );
}
