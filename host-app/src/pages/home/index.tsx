import { Suspense } from "react";
import { Link } from "react-router";
// Import shared design system components
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "sharedDesignSystem/components/ui";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Home</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Products MFE Card */}
          <Suspense fallback={<>Loading</>}>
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
          <Suspense fallback={<>Loading</>}>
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
          <Suspense fallback={<>Loading</>}>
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
}
