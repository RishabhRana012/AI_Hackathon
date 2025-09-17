import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChatInterface } from "@/components/ChatInterface";
import { LogViewer } from "@/components/LogViewer";
import { PlaybookDashboard, type Playbook } from "@/components/PlaybookDashboard";
import { PlaybookExecutor } from "@/components/PlaybookExecutor";

interface DashboardProps {
  selectedProduct?: string;
  selectedClient?: string;
  selectedEnvironment?: string;
  userSession?: any;
}

// Mock playbooks data - in real app this would come from your backend
const mockPlaybooks: Playbook[] = [
  {
    id: "restart-services",
    name: "Restart Application Services",
    description: "Gracefully restart all application services with health checks",
    category: "application",
    difficulty: "low",
    estimatedTime: "5 minutes",
    lastRun: new Date("2024-09-15"),
    successRate: 98,
    tags: ["restart", "health-check", "zero-downtime"]
  },
  {
    id: "db-connection-fix",
    name: "Database Connection Pool Reset",
    description: "Reset database connection pools and clear stale connections",
    category: "database", 
    difficulty: "medium",
    estimatedTime: "10 minutes",
    lastRun: new Date("2024-09-14"),
    successRate: 92,
    tags: ["database", "connection-pool", "performance"]
  },
  {
    id: "disk-cleanup",
    name: "System Disk Cleanup",
    description: "Clean temporary files, logs, and free up disk space",
    category: "system",
    difficulty: "low", 
    estimatedTime: "15 minutes",
    successRate: 95,
    tags: ["cleanup", "disk-space", "maintenance"]
  },
  {
    id: "network-diagnostics",
    name: "Network Connectivity Diagnostics",
    description: "Run comprehensive network tests and generate connectivity report",
    category: "networking",
    difficulty: "medium",
    estimatedTime: "8 minutes",
    successRate: 88,
    tags: ["network", "diagnostics", "connectivity"]
  },
  {
    id: "security-patch",
    name: "Apply Security Updates",
    description: "Apply critical security patches and restart affected services",
    category: "system",
    difficulty: "high",
    estimatedTime: "30 minutes", 
    lastRun: new Date("2024-09-10"),
    successRate: 85,
    tags: ["security", "patches", "updates", "critical"]
  }
]; // todo: remove mock functionality

export default function Dashboard({ 
  selectedProduct, 
  selectedClient, 
  selectedEnvironment, 
  userSession 
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeExecution, setActiveExecution] = useState();

  const handleLogQuery = (query: string, productId?: string) => {
    console.log(`AI analyzing logs: "${query}" for product: ${productId}`);
    setSearchQuery(query);
  };

  const handleExecutePlaybook = (playbookId: string) => {
    console.log(`Starting execution of playbook: ${playbookId}`);
    // In real app, this would trigger the actual Ansible playbook execution
    // via your FastAPI backend
  };

  if (!selectedProduct || !selectedClient || !selectedEnvironment) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <div className="h-12 w-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
            🏢
          </div>
          <h2 className="text-lg font-semibold mb-2">Select Environment</h2>
          <p className="text-sm">
            {!selectedProduct ? "Choose a product from the sidebar to begin" :
             !selectedClient ? "Select a client to continue" :
             "Select an environment to start analyzing logs and executing playbooks"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex gap-6 p-6 min-h-0">
      {/* Left Panel - AI Chat & Log Analysis */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <div className="flex-1">
          <ChatInterface 
            selectedProduct={selectedProduct}
            selectedClient={selectedClient}
            selectedEnvironment={selectedEnvironment}
            onLogQuery={handleLogQuery}
          />
        </div>
        
        <div className="flex-1">
          <LogViewer 
            selectedProduct={selectedProduct}
            selectedClient={selectedClient}
            selectedEnvironment={selectedEnvironment}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Right Panel - Playbooks & Execution */}
      <div className="w-96 flex flex-col gap-6">
        <div className="flex-1">
          <PlaybookDashboard 
            playbooks={mockPlaybooks}
            onExecutePlaybook={handleExecutePlaybook}
          />
        </div>
        
        <div className="h-80">
          <PlaybookExecutor 
            execution={activeExecution}
          />
        </div>
      </div>
    </div>
  );
}