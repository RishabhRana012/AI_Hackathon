import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, Users, Activity } from "lucide-react";
import type { Product } from "@/components/ProductSelector";

interface ProductOverviewProps {
  products: Product[];
  onProductSelect: (productId: string) => void;
}

// Enhanced product list based on Insurity's actual products
const productMetrics = {
  "surepatc": { servers: 15, environments: 3, status: "healthy" },
  "bin": { servers: 8, environments: 2, status: "healthy" },
  "claims": { servers: 18, environments: 3, status: "warning" },
  "qlik": { servers: 4, environments: 1, status: "healthy" },
  "underwriting": { servers: 12, environments: 3, status: "healthy" },
  "bridge": { servers: 6, environments: 2, status: "healthy" },
  "codeobjects": { servers: 5, environments: 2, status: "healthy" },
  "code": { servers: 7, environments: 2, status: "healthy" },
  "conceptone": { servers: 10, environments: 3, status: "healthy" },
  "cxp": { servers: 9, environments: 2, status: "warning" },
  "dhdata": { servers: 11, environments: 3, status: "healthy" },
  "ids": { servers: 8, environments: 2, status: "healthy" },
  "sure": { servers: 20, environments: 4, status: "healthy" },
  "ims": { servers: 13, environments: 3, status: "healthy" },
  "spatialkey": { servers: 6, environments: 2, status: "healthy" },
  "maprisk": { servers: 7, environments: 2, status: "healthy" },
  "valen": { servers: 9, environments: 3, status: "healthy" },
  "ssg": { servers: 5, environments: 2, status: "healthy" },
  "wcxp": { servers: 8, environments: 2, status: "warning" },
};

const allProducts = [
  { id: "surepatc", name: "SurePatc", description: "Insurance policy patching and management system" },
  { id: "bin", name: "BIN", description: "Business Intelligence and Analytics Platform" },
  { id: "bridge", name: "Bridge", description: "Integration and connectivity platform" },
  { id: "codeobjects", name: "CodeObjects", description: "Object-oriented development framework" },
  { id: "code", name: "Code", description: "Development and code management platform" },
  { id: "conceptone", name: "ConceptOne", description: "Unified business concept management" },
  { id: "cxp", name: "CXP", description: "Customer experience platform" },
  { id: "dhdata", name: "DH/Data", description: "Data handling and processing system" },
  { id: "ids", name: "IDS", description: "Intrusion detection and security system" },
  { id: "sure", name: "Sure", description: "Core insurance processing platform" },
  { id: "ims", name: "IMS", description: "Information management system" },
  { id: "qlik", name: "Qlik", description: "Business intelligence and data visualization" },
  { id: "spatialkey", name: "SpatialKey", description: "Geographic data analysis and mapping" },
  { id: "claims", name: "Claims", description: "Insurance claims processing and management" },
  { id: "maprisk", name: "Maprisk", description: "Risk mapping and assessment tools" },
  { id: "underwriting", name: "Underwriting", description: "Insurance underwriting and risk assessment" },
  { id: "valen", name: "Valen", description: "Data analytics and validation platform" },
  { id: "ssg", name: "SSG", description: "Secure service gateway" },
  { id: "wcxp", name: "WCXP", description: "Workers' compensation experience platform" },
];

export default function ProductOverview({ products, onProductSelect }: ProductOverviewProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "bg-green-500/10 text-green-600 border-green-500/20";
      case "warning": return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "error": return "bg-red-500/10 text-red-600 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">Product Overview</h1>
        <p className="text-muted-foreground">
          Comprehensive view of all Insurity products and their infrastructure status
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allProducts.map((product) => {
          const metrics = productMetrics[product.id as keyof typeof productMetrics] || 
                         { servers: 0, environments: 0, status: "unknown" };
          
          return (
            <Card 
              key={product.id} 
              className="hover-elevate cursor-pointer transition-all duration-200"
              onClick={() => onProductSelect(product.id)}
              data-testid={`card-product-${product.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Server className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                    </div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(metrics.status)}`}
                  >
                    {metrics.status}
                  </Badge>
                </div>
                <CardDescription className="text-sm">
                  {product.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Server className="h-4 w-4 text-muted-foreground" />
                      <span className="text-2xl font-bold" data-testid={`text-server-count-${product.id}`}>
                        {metrics.servers}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Servers</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Activity className="h-4 w-4 text-muted-foreground" />
                      <span className="text-2xl font-bold">
                        {metrics.environments}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Environments</p>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  data-testid={`button-manage-${product.id}`}
                >
                  Manage Infrastructure
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}