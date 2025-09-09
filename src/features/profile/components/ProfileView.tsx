import Card from "../../../shared/components/Card";
import { formatDate } from "../../../shared/utils/helpers";
import { User } from "../types/User";

interface ProfileViewProps {
  user: User;
}

const ProfileView = ({ user }: ProfileViewProps) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-sm">Profile Photo</span>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {user.name}
                {user.isVerified && (
                  <span className="ml-2 text-blue-500" title="Verified">
                    ✓
                  </span>
                )}
              </h2>

              <p className="text-gray-600 mb-4">{user.email}</p>

              {user.bio && (
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {user.bio}
                </p>
              )}

              <div className="space-y-2 text-sm text-gray-600">
                {user.location && (
                  <div className="flex items-center justify-center">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {user.location}
                  </div>
                )}

                {user.website && (
                  <div className="flex items-center justify-center">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      />
                    </svg>
                    <a
                      href={user.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {user.website}
                    </a>
                  </div>
                )}

                <div className="flex items-center justify-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3a4 4 0 118 0v4m-4 12v-4.43A1 1 0 0113 13h0a1 1 0 011 1V19a1 1 0 01-1 1H9a1 1 0 01-1-1z"
                    />
                  </svg>
                  Joined {formatDate(user.joinedAt)}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Account Information */}
          <Card title="Account Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-gray-500 mb-1">User ID</label>
                <p className="font-mono text-gray-900">{user.id}</p>
              </div>

              <div>
                <label className="block text-gray-500 mb-1">
                  Account Status
                </label>
                <div className="flex items-center">
                  <span
                    className={`inline-block w-2 h-2 rounded-full mr-2 ${
                      user.isVerified ? "bg-green-500" : "bg-yellow-500"
                    }`}
                  ></span>
                  <span
                    className={
                      user.isVerified ? "text-green-700" : "text-yellow-700"
                    }
                  >
                    {user.isVerified ? "Verified" : "Unverified"}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Email</label>
                <p className="text-gray-900">{user.email}</p>
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Member Since</label>
                <p className="text-gray-900">{formatDate(user.joinedAt)}</p>
              </div>
            </div>
          </Card>

          {/* Preferences */}
          <Card title="Preferences">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">
                    Newsletter Subscription
                  </p>
                  <p className="text-sm text-gray-600">
                    Receive updates about new products and features
                  </p>
                </div>
                <div
                  className={`w-12 h-6 rounded-full ${
                    user.preferences.newsletter ? "bg-blue-600" : "bg-gray-300"
                  } relative`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      user.preferences.newsletter
                        ? "transform translate-x-6"
                        : "translate-x-0.5"
                    }`}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">
                    Push Notifications
                  </p>
                  <p className="text-sm text-gray-600">
                    Get notified about important updates
                  </p>
                </div>
                <div
                  className={`w-12 h-6 rounded-full ${
                    user.preferences.notifications
                      ? "bg-blue-600"
                      : "bg-gray-300"
                  } relative`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      user.preferences.notifications
                        ? "transform translate-x-6"
                        : "translate-x-0.5"
                    }`}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Public Profile</p>
                  <p className="text-sm text-gray-600">
                    Make your profile visible to other users
                  </p>
                </div>
                <div
                  className={`w-12 h-6 rounded-full ${
                    user.preferences.publicProfile
                      ? "bg-blue-600"
                      : "bg-gray-300"
                  } relative`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      user.preferences.publicProfile
                        ? "transform translate-x-6"
                        : "translate-x-0.5"
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Statistics */}
          <Card title="Activity Statistics">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-gray-600">Orders Placed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-sm text-gray-600">Reviews Written</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-sm text-gray-600">Wishlist Items</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
