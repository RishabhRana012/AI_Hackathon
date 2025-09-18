import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Server, 
  Database, 
  Globe, 
  Cpu, 
  Network, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Activity,
  Monitor,
  Users,
  Building2,
  Eye,
  FileText
} from "lucide-react";
import type { Product } from "@/components/ProductSelector";
import { useLocation } from "wouter";

interface ProductInfrastructureProps {
  selectedProduct?: string;
  userSession?: any;
  products: Product[];
  onSelectionChange: (selection: { productId?: string; clientId?: string; environmentId?: string }) => void;
}

export default function ProductInfrastructure({ 
  selectedProduct, 
  userSession, 
  products,
  onSelectionChange 
}: ProductInfrastructureProps) {
  const [, setLocation] = useLocation();

  // Find the selected product
  const currentProduct = products.find(p => p.id === selectedProduct);

  if (!currentProduct) {
    return (
      <div className="flex flex-col h-full p-6">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Monitor className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Product Selected</h2>
            <p className="text-muted-foreground">Please select a product to view its infrastructure.</p>
          </div>
        </div>
      </div>
    );
  }

  // Filter clients based on user role
  const visibleClients = userSession?.role === "admin" 
    ? currentProduct.clients 
    : currentProduct.clients.filter(client => client.id === userSession?.clientId);

  // Calculate summary stats
  const totalServers = visibleClients.reduce((acc, client) => 
    acc + client.environments.reduce((envAcc, env) => envAcc + env.servers.length, 0), 0);
  const totalEnvironments = visibleClients.reduce((acc, client) => 
    acc + client.environments.length, 0);
  const onlineServers = visibleClients.reduce((acc, client) => 
    acc + client.environments.reduce((envAcc, env) => 
      envAcc + env.servers.filter(s => s.status === "online").length, 0), 0);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "offline": return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "app": return <Cpu className="h-4 w-4 text-blue-500" />;
      case "web": return <Globe className="h-4 w-4 text-green-500" />;
      case "database": return <Database className="h-4 w-4 text-purple-500" />;
      case "load-balancer": return <Network className="h-4 w-4 text-orange-500" />;
      default: return <Server className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500/10 text-green-600 border-green-500/20";
      case "warning": return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "offline": return "bg-red-500/10 text-red-600 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  const handleViewLogs = (server: any, environment: any, client: any) => {
    onSelectionChange({
      productId: selectedProduct,
      clientId: client.id,
      environmentId: environment.id
    });
    setLocation('/logs');
  };

  const handleRunPlaybook = (server: any, environment: any, client: any) => {
    onSelectionChange({
      productId: selectedProduct,
      clientId: client.id,
      environmentId: environment.id
    });
    setLocation('/playbooks');
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 p-6 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2" data-testid="text-page-title">
              <Monitor className="h-8 w-8 text-primary" />
              {currentProduct.name} Infrastructure
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage servers and environments across all clients
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto px-6 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Building2 className="h-4 w-4 text-blue-500" />
                Clients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-clients">
                {visibleClients.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Activity className="h-4 w-4 text-green-500" />
                Environments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-environments">
                {totalEnvironments}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Server className="h-4 w-4 text-purple-500" />
                Servers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold" data-testid="text-total-servers">
                  {onlineServers}/{totalServers}
                </div>
                <Badge variant="outline" className="text-xs">
                  {totalServers > 0 ? Math.round((onlineServers / totalServers) * 100) : 0}% Online
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Client Accordion */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Infrastructure by Client
            </CardTitle>
            <CardDescription>
              Expand clients to view their environments and servers
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
          <Accordion type="single" collapsible className="space-y-2">
            {visibleClients.map((client) => {
              const clientServers = client.environments.reduce((acc, env) => acc + env.servers.length, 0);
              const clientOnlineServers = client.environments.reduce((acc, env) => 
                acc + env.servers.filter(s => s.status === "online").length, 0);

              return (
                <AccordionItem 
                  key={client.id} 
                  value={client.id}
                  data-testid={`section-client-${client.id}`}
                  className="border rounded-lg px-3"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center justify-between w-full mr-4">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-blue-500" />
                        <div>
                          <div className="font-medium text-left">{client.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {client.environments.length} environments • {clientServers} servers
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {clientOnlineServers}/{clientServers} Online
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-4">
                    <div className="space-y-4">
                      {client.environments.map((environment) => (
                        <div 
                          key={environment.id}
                          className="border rounded-lg p-4 space-y-3"
                          data-testid={`section-environment-${environment.id}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Activity className="h-4 w-4 text-green-500" />
                              <span className="font-medium">{environment.name}</span>
                              <Badge variant="secondary" className="text-xs">
                                {environment.type}
                              </Badge>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {environment.servers.length} servers
                            </Badge>
                          </div>
                          
                          {/* Servers Grid */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                            {environment.servers.map((server) => (
                              <Card 
                                key={server.id} 
                                className="hover-elevate"
                                data-testid={`card-server-${server.id}`}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                      {getTypeIcon(server.type)}
                                      <div>
                                        <div className="font-medium text-sm">{server.name}</div>
                                        <div className="text-xs text-muted-foreground">{server.ipAddress}</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      {getStatusIcon(server.status)}
                                      <Badge 
                                        variant="outline" 
                                        className={`text-xs ${getStatusColor(server.status)}`}
                                      >
                                        {server.status}
                                      </Badge>
                                    </div>
                                  </div>
                                  
                                  <div className="flex gap-1">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="flex-1 text-xs"
                                      data-testid={`button-view-logs-${server.id}`}
                                      onClick={() => handleViewLogs(server, environment, client)}
                                    >
                                      <Eye className="h-3 w-3 mr-1" />
                                      Logs
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="flex-1 text-xs"
                                      data-testid={`button-run-playbook-${server.id}`}
                                      onClick={() => handleRunPlaybook(server, environment, client)}
                                    >
                                      <FileText className="h-3 w-3 mr-1" />
                                      Playbook
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}