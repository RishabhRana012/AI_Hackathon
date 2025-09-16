import { Bot, Calendar, Settings, Home, Activity } from "lucide-react";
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
} from "@/components/ui/sidebar";
import { ProductSelector, type Product } from "./ProductSelector";

interface AppSidebarProps {
  products: Product[];
  selectedProduct?: string;
  onProductSelect: (productId: string) => void;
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
    url: "/analysis",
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
];

export function AppSidebar({ products, selectedProduct, onProductSelect }: AppSidebarProps) {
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
              onProductSelect={onProductSelect}
            />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}