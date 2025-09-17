import { Bot, Calendar, Settings, Home, Activity, LogOut, User, LayoutGrid } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ProductSelector, type Product } from "./ProductSelector";
import type { UserSession } from "./UserLogin";

interface AppSidebarProps {
  products: Product[];
  selectedProduct?: string;
  selectedClient?: string;
  selectedEnvironment?: string;
  userRole?: "admin" | "client";
  userClientId?: string;
  onSelectionChange: (selection: {
    productId?: string;
    clientId?: string;
    environmentId?: string;
  }) => void;
  userSession: UserSession;
  onLogout: () => void;
}

// Navigation items
const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "AI Analysis", 
    url: "/ai-analysis",
    icon: Bot,
  },
  {
    title: "Log Viewer",
    url: "/logs",
    icon: Calendar,
  },
  {
    title: "Playbooks",
    url: "/playbooks", 
    icon: Settings,
  },
  {
    title: "Monitoring",
    url: "/monitoring",
    icon: Activity,
  },
  {
    title: "Layouts",
    url: "/layouts",
    icon: LayoutGrid,
  },
];

export function AppSidebar({ 
  products, 
  selectedProduct, 
  selectedClient,
  selectedEnvironment,
  userRole,
  userClientId,
  onSelectionChange,
  userSession,
  onLogout
}: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-sidebar-foreground">DevOps AI</h2>
            <p className="text-xs text-sidebar-foreground/70">Insurity Infrastructure</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className="hover-elevate"
                    data-testid={`nav-${item.title.toLowerCase()}`}
                  >
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupContent>
            <ProductSelector 
              products={products}
              selectedProduct={selectedProduct}
              selectedClient={selectedClient}
              selectedEnvironment={selectedEnvironment}
              userRole={userRole}
              userClientId={userClientId}
              onSelectionChange={onSelectionChange}
            />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 p-2 rounded-md bg-sidebar-accent/50">
            <User className="h-4 w-4 text-sidebar-foreground" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {userSession.username}
              </p>
              <p className="text-xs text-sidebar-foreground/70 capitalize">
                {userSession.role} {userSession.clientName && `• ${userSession.clientName}`}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}