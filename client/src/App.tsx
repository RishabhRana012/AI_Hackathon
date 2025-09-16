import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AppSidebar } from "@/components/AppSidebar";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/not-found";
import type { Product } from "@/components/ProductSelector";

// Mock products data - in real app this would come from your backend API
const mockProducts: Product[] = [
  {
    id: "insurance-core",
    name: "Insurance Core Platform",
    description: "Core insurance processing and policy management system",
    servers: [
      { id: "core-app-01", name: "Core Application Server 1", type: "app", status: "online" },
      { id: "core-web-01", name: "Core Web Server 1", type: "web", status: "online" },
      { id: "core-db-01", name: "Core Database Server", type: "database", status: "warning" },
      { id: "core-rsp-01", name: "Core RSP Server", type: "rsp", status: "online" }
    ]
  },
  {
    id: "claims-processing", 
    name: "Claims Processing System",
    description: "Automated claims processing and workflow management",
    servers: [
      { id: "claims-app-01", name: "Claims App Server 1", type: "app", status: "online" },
      { id: "claims-app-02", name: "Claims App Server 2", type: "app", status: "error" },
      { id: "claims-web-01", name: "Claims Web Server", type: "web", status: "online" },
      { id: "claims-db-01", name: "Claims Database", type: "database", status: "online" }
    ]
  },
  {
    id: "customer-portal",
    name: "Customer Self-Service Portal", 
    description: "Customer-facing portal for policy management and claims",
    servers: [
      { id: "portal-web-01", name: "Portal Web Server 1", type: "web", status: "maintenance" },
      { id: "portal-web-02", name: "Portal Web Server 2", type: "web", status: "online" },
      { id: "portal-app-01", name: "Portal Application Server", type: "app", status: "online" }
    ]
  },
  {
    id: "agent-platform",
    name: "Agent Management Platform",
    description: "Tools and systems for insurance agents and brokers",
    servers: [
      { id: "agent-app-01", name: "Agent App Server", type: "app", status: "online" },
      { id: "agent-web-01", name: "Agent Web Server", type: "web", status: "online" },
      { id: "agent-db-01", name: "Agent Database", type: "database", status: "online" },
      { id: "agent-rsp-01", name: "Agent RSP Server", type: "rsp", status: "warning" }
    ]
  }
]; // todo: remove mock functionality

function Router({ selectedProduct }: { selectedProduct?: string }) {
  return (
    <Switch>
      <Route path="/" component={() => <Dashboard selectedProduct={selectedProduct} />} />
      <Route path="/analysis" component={() => <Dashboard selectedProduct={selectedProduct} />} />
      <Route path="/logs" component={() => <Dashboard selectedProduct={selectedProduct} />} />
      <Route path="/playbooks" component={() => <Dashboard selectedProduct={selectedProduct} />} />
      <Route path="/monitoring" component={() => <Dashboard selectedProduct={selectedProduct} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState<string>();
  
  // Custom sidebar width for the DevOps dashboard
  const style = {
    "--sidebar-width": "22rem",       // 352px for better product display
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark">
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar 
                products={mockProducts}
                selectedProduct={selectedProduct}
                onProductSelect={setSelectedProduct}
              />
              <div className="flex flex-col flex-1 min-w-0">
                <header className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                  <div className="flex items-center gap-2">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div>
                      <h1 className="font-semibold text-lg">DevOps AI Dashboard</h1>
                      <p className="text-xs text-muted-foreground">
                        {selectedProduct ? `Managing: ${mockProducts.find(p => p.id === selectedProduct)?.name}` : "Select a product to begin"}
                      </p>
                    </div>
                  </div>
                  <ThemeToggle />
                </header>
                <main className="flex-1 overflow-hidden">
                  <Router selectedProduct={selectedProduct} />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
