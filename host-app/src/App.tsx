import { Home, Moon, Package, User } from "lucide-react";
import { Suspense } from "react";
import { Link, Route, Routes } from "react-router";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import HomePage from "@/pages/home";
import ProductList from "mfeProducts/ProductList";

import ProfilePage from "mfeProfile/ProfilePage";
import "./App.css";

const leftSideMenuItemList = [
  { title: "Home", href: "/", icon: Home, isActive: true },
  { title: "Products", href: "/products", icon: Package },
];

const rightSideMenuItemList = [
  { title: "Light/Dark Mode", href: "#", icon: Moon },
  { title: "Profile", href: "/profile", icon: User },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <NavigationMenu className="flex w-full items-center justify-between py-5 px-3">
        <NavigationMenuList className="space-x-3">
          {leftSideMenuItemList.map((item) => (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink asChild>
                <Link to={item.href}>
                  <item.icon className="h-6! w-6!" />
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
        <NavigationMenuList className="space-x-3">
          {rightSideMenuItemList.map((item) => (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink asChild>
                <Link to={item.href}>
                  <item.icon className="h-6! w-6!" />
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      {/* Main Content */}
      <main className="flex-1">
        <Suspense fallback={<>Loading...</>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
