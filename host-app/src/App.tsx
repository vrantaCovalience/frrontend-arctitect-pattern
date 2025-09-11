import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router";
import "./App.css";
import User from "./pages/user";

// Import shared design system components
import { Button } from "sharedDesignSystem/Button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "sharedDesignSystem/Card";

// Lazy load micro-frontends
const RemoteApp = lazy(() => import("remoteApp/RemoteApp"));
const ProductsApp = lazy(() => import("mfeProducts/ProductsApp"));
const UserProfile = lazy(() => import("mfeProfile/UserProfile"));

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center p-8">
    <div className="w-8 h-8 animate-spin rounded-full border-2 border-gray-300 border-top-blue-600"></div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex space-x-4">
                <Link
                  to="/"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  Products
                </Link>
                <Link
                  to="/profile"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  Profile (MFE)
                </Link>
                <Link
                  to="/user"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  User (Host)
                </Link>
                <Link
                  to="/payment"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  Payment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/*" element={<ProductsApp />} />
            <Route path="/profile/*" element={<UserProfile />} />
            <Route path="/user" element={<User />} />
            <Route path="/payment/*" element={<RemoteApp />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

// Simple Home Page Component
const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Home</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Products MFE Card */}
          <Suspense fallback={<LoadingSpinner />}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-800">
                  Products MFE
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Browse products with search and filtering capabilities.
                  Includes detailed product views with add-to-cart
                  functionality.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="default" className="w-full">
                  <Link to="/products">View Products</Link>
                </Button>
              </CardFooter>
            </Card>
          </Suspense>

          {/* Profile MFE Card */}
          <Suspense fallback={<LoadingSpinner />}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-800">
                  Profile MFE
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Manage user profile information, preferences, and account
                  settings with a comprehensive editing interface.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="secondary" className="w-full">
                  <Link to="/profile">View Profile</Link>
                </Button>
              </CardFooter>
            </Card>
          </Suspense>

          {/* Payment MFE Card */}
          <Suspense fallback={<LoadingSpinner />}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-800">
                  Payment MFE
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Existing payment processing micro-frontend integrated with
                  Module Federation.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/payment">View Payment</Link>
                </Button>
              </CardFooter>
            </Card>
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default App;
