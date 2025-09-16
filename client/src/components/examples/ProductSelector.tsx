import { useState } from "react";
import { ProductSelector, type Product } from "../ProductSelector";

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
  }
]; // todo: remove mock functionality

export default function ProductSelectorExample() {
  const [selectedProduct, setSelectedProduct] = useState<string>();

  return (
    <div className="p-4 max-w-md">
      <ProductSelector 
        products={mockProducts}
        selectedProduct={selectedProduct}
        onProductSelect={setSelectedProduct}
      />
    </div>
  );
}