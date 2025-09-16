import { useState } from "react";
import { ChevronDown, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { StatusIndicator } from "./StatusIndicator";
import { ServerTypeIcon } from "./ServerTypeIcon";

export interface Product {
  id: string;
  name: string;
  description: string;
  servers: Array<{
    id: string;
    name: string;
    type: "app" | "web" | "database" | "rsp";
    status: "online" | "warning" | "error" | "maintenance";
  }>;
}

interface ProductSelectorProps {
  products: Product[];
  selectedProduct?: string;
  onProductSelect: (productId: string) => void;
}

export function ProductSelector({ 
  products, 
  selectedProduct, 
  onProductSelect 
}: ProductSelectorProps) {
  const [expandedProducts, setExpandedProducts] = useState<Set<string>>(new Set());

  const toggleExpanded = (productId: string) => {
    const newExpanded = new Set(expandedProducts);
    if (newExpanded.has(productId)) {
      newExpanded.delete(productId);
    } else {
      newExpanded.add(productId);
    }
    setExpandedProducts(newExpanded);
  };

  const handleProductClick = (productId: string) => {
    console.log(`Product selected: ${productId}`);
    onProductSelect(productId);
    if (!expandedProducts.has(productId)) {
      toggleExpanded(productId);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-1">
        <Building2 className="h-4 w-4 text-muted-foreground" />
        <h3 className="font-medium text-sm">Products</h3>
      </div>
      
      {products.map((product) => {
        const isSelected = selectedProduct === product.id;
        const isExpanded = expandedProducts.has(product.id);
        const serverCount = product.servers.length;
        const healthyServers = product.servers.filter(s => s.status === "online").length;
        
        return (
          <Card 
            key={product.id} 
            className={isSelected ? "ring-2 ring-primary" : ""}
          >
            <Collapsible open={isExpanded} onOpenChange={() => toggleExpanded(product.id)}>
              <CollapsibleTrigger asChild>
                <CardContent className="p-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-0 h-auto hover-elevate"
                    onClick={() => handleProductClick(product.id)}
                    data-testid={`button-select-product-${product.id}`}
                  >
                    <div className="flex items-start gap-3 text-left">
                      <div className="flex-1 space-y-2">
                        <div className="font-medium text-sm">{product.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {product.description}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {healthyServers}/{serverCount} servers
                          </Badge>
                          <StatusIndicator 
                            status={healthyServers === serverCount ? "online" : "warning"}
                          />
                        </div>
                      </div>
                    </div>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </Button>
                </CardContent>
              </CollapsibleTrigger>
              
              <CollapsibleContent>
                <div className="px-4 pb-4 space-y-2">
                  <div className="text-xs text-muted-foreground mb-2">Servers</div>
                  {product.servers.map((server) => (
                    <div 
                      key={server.id}
                      className="flex items-center gap-3 p-2 rounded-md bg-muted/50 hover-elevate"
                      data-testid={`server-${server.id}`}
                    >
                      <ServerTypeIcon type={server.type} />
                      <div className="flex-1">
                        <div className="text-sm font-medium">{server.name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{server.type} server</div>
                      </div>
                      <StatusIndicator status={server.status} showText />
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        );
      })}
    </div>
  );
}