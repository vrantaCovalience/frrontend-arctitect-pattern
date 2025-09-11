import React, { useState } from "react";
import EditProfile from "./components/EditProfile";
import UserProfile from "./components/UserProfile";

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<"profile" | "edit">("profile");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex space-x-4">
          <button
            onClick={() => setActiveView("profile")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeView === "profile"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            View Profile
          </button>
          <button
            onClick={() => setActiveView("edit")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeView === "edit"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Content */}
      {activeView === "profile" && <UserProfile />}
      {activeView === "edit" && <EditProfile />}
    </div>
  );
};

export default App;
