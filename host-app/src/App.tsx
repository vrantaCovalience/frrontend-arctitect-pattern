import { Home, Moon, Package, Sun, User } from "lucide-react";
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
import { Button } from "sharedDesignSystem/components/ui";
import "./App.css";
import { useTheme } from "./context/theme-provider";

const leftSideMenuItemList = [
  { title: "Home", href: "/", icon: Home, isActive: true },
  { title: "Products", href: "/products", icon: Package },
];

function App() {
  const { setTheme, theme } = useTheme();

  const handleThemeChange = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <NavigationMenu className="flex w-full items-center justify-between py-5 px-3 bg-card/50 border-b border-border backdrop-blur-sm">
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
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Button onClick={handleThemeChange} variant="link">
                {theme === "dark" ? (
                  <Sun className="h-6! w-6!" />
                ) : (
                  <Moon className="h-6! w-6!" />
                )}
              </Button>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/profile">
                <User className="h-6! w-6!" />
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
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
