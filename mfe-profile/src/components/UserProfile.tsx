import React, { Suspense } from "react";
import { mockUser } from "../data/user";

// Import shared design system components
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "sharedDesignSystem/Card";
// Loading fallback
const ComponentLoader = () => (
  <div className="animate-pulse bg-gray-200 rounded h-8 w-24"></div>
);

const UserProfile: React.FC = () => {
  const user = mockUser;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            User Profile
          </h1>
          <p className="text-gray-600">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Header Card */}
        <Suspense fallback={<ComponentLoader />}>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center">
                <img
                  src={user.avatar}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-blue-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/150x150?text=Avatar";
                  }}
                />
                <h2 className="text-2xl font-bold text-gray-800 mb-1">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <p className="text-sm text-gray-500 mb-4">
                  Member since{" "}
                  {new Date(user.joinDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                {user.bio && (
                  <p className="text-gray-700 max-w-2xl leading-relaxed">
                    {user.bio}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </Suspense>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Suspense fallback={<ComponentLoader />}>
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">
                      First Name:
                    </span>
                    <span className="text-gray-600">{user.firstName}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">
                      Last Name:
                    </span>
                    <span className="text-gray-600">{user.lastName}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Email:</span>
                    <span className="text-gray-600">{user.email}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Phone:</span>
                    <span className="text-gray-600">{user.phone}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Location:</span>
                    <span className="text-gray-600">{user.location}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Company:</span>
                    <span className="text-gray-600">{user.company}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Suspense>

          {/* Account Statistics */}
          <Suspense fallback={<ComponentLoader />}>
            <Card>
              <CardHeader>
                <CardTitle>Account Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {user.stats.orders}
                    </div>
                    <div className="text-sm text-gray-600">Orders</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {user.stats.reviews}
                    </div>
                    <div className="text-sm text-gray-600">Reviews</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      {user.stats.wishlist}
                    </div>
                    <div className="text-sm text-gray-600">Wishlist</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Suspense>

          {/* Preferences */}
          <Suspense fallback={<ComponentLoader />}>
            <Card>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">
                      Email Notifications:
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        user.preferences.notifications
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {user.preferences.notifications ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">
                      Dark Mode:
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        user.preferences.darkMode
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {user.preferences.darkMode ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">
                      Newsletter:
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        user.preferences.newsletter
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {user.preferences.newsletter
                        ? "Subscribed"
                        : "Unsubscribed"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Suspense>

          {/* Additional Information */}
          <Suspense fallback={<ComponentLoader />}>
            <Card>
              <CardHeader>
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <span className="font-medium text-gray-700 block mb-1">
                      Website:
                    </span>
                    <a
                      href={user.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {user.website}
                    </a>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 block mb-1">
                      Account Type:
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Premium Member
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 block mb-1">
                      Last Login:
                    </span>
                    <span className="text-gray-600 text-sm">
                      {new Date().toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
