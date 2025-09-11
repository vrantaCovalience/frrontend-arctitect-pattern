import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// Demo component to showcase the design system
const DesignSystemDemo = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Shared Design System</h1>
      <p>
        This is a standalone design system that can be consumed by other
        micro-frontends.
      </p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DesignSystemDemo />
  </React.StrictMode>
);
