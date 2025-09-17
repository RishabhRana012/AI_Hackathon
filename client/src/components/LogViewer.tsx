import { useState, useEffect } from "react";
import { Search, Download, RefreshCw, Filter, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface LogEntry {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  service: string;
  message: string;
  details?: string;
}

interface LogViewerProps {
  selectedProduct?: string;
  selectedClient?: string;
  selectedEnvironment?: string;
  searchQuery?: string;
}

const logLevelColors = {
  INFO: "text-blue-400",
  WARN: "text-yellow-400", 
  ERROR: "text-red-400",
  DEBUG: "text-gray-400",
};

export function LogViewer({ 
  selectedProduct, 
  selectedClient, 
  selectedEnvironment, 
  searchQuery 
}: LogViewerProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState(searchQuery || "");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock log data - in real app this would fetch from your log aggregation service
  const mockLogs: LogEntry[] = [
    {
      id: "1",
      timestamp: "2024-09-16 14:32:15",
      level: "ERROR",
      service: "app-server-01",
      message: "Database connection timeout after 30s",
      details: "Connection pool exhausted. Active connections: 50/50"
    },
    {
      id: "2", 
      timestamp: "2024-09-16 14:32:10",
      level: "WARN",
      service: "web-server-01",
      message: "High memory usage detected: 85%",
      details: "Memory threshold exceeded. Consider scaling."
    },
    {
      id: "3",
      timestamp: "2024-09-16 14:31:45",
      level: "INFO",
      service: "database-01",
      message: "Backup completed successfully",
      details: "Backup size: 2.4GB, Duration: 45s"
    },
    {
      id: "4",
      timestamp: "2024-09-16 14:30:22",
      level: "ERROR", 
      service: "app-server-01",
      message: "Failed to process claim submission",
      details: "ClaimID: CLM-123456, Error: Validation failed for required field 'policy_number'"
    },
    {
      id: "5",
      timestamp: "2024-09-16 14:29:18",
      level: "DEBUG",
      service: "rsp-server-01",
      message: "API request processed",
      details: "Endpoint: /api/claims/submit, Duration: 125ms, Status: 200"
    }
  ]; // todo: remove mock functionality

  useEffect(() => {
    // Simulate loading logs based on selected environment
    if (selectedProduct && selectedClient && selectedEnvironment) {
      setIsRefreshing(true);
      setTimeout(() => {
        setLogs(mockLogs);
        setIsRefreshing(false);
      }, 1000);
    } else {
      setLogs([]);
    }
  }, [selectedProduct, selectedClient, selectedEnvironment]);

  useEffect(() => {
    // Apply filters
    let filtered = logs;
    
    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.details && log.details.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (selectedLevel !== "all") {
      filtered = filtered.filter(log => log.level === selectedLevel);
    }
    
    if (selectedService !== "all") {
      filtered = filtered.filter(log => log.service === selectedService);
    }
    
    setFilteredLogs(filtered);
  }, [logs, searchTerm, selectedLevel, selectedService]);

  useEffect(() => {
    if (searchQuery) {
      setSearchTerm(searchQuery);
    }
  }, [searchQuery]);

  const handleRefresh = () => {
    console.log(`Refreshing logs for product: ${selectedProduct}`);
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const handleExport = () => {
    console.log(`Exporting ${filteredLogs.length} log entries`);
  };

  const services = Array.from(new Set(logs.map(log => log.service)));
  const errorCount = logs.filter(log => log.level === "ERROR").length;
  const warnCount = logs.filter(log => log.level === "WARN").length;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Log Analysis
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="text-xs">
              {errorCount} errors
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {warnCount} warnings
            </Badge>
            <Button
              variant="outline" 
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              data-testid="button-refresh-logs"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              data-testid="button-export-logs"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col gap-4 p-0">
        <div className="flex-shrink-0 px-6 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-log-search"
              />
            </div>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="ERROR">Error</SelectItem>
                <SelectItem value="WARN">Warning</SelectItem>
                <SelectItem value="INFO">Info</SelectItem>
                <SelectItem value="DEBUG">Debug</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {services.map(service => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <ScrollArea className="flex-1 px-6" data-testid="log-entries">
          {!selectedProduct || !selectedClient || !selectedEnvironment ? (
            <div className="text-center text-muted-foreground py-8">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm">Select a product, client, and environment to view logs</p>
            </div>
          ) : isRefreshing ? (
            <div className="text-center text-muted-foreground py-8">
              <RefreshCw className="h-8 w-8 mx-auto mb-4 animate-spin" />
              <p className="text-sm">Loading logs...</p>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm">No logs match your search criteria</p>
            </div>
          ) : (
            <div className="space-y-2 pb-4">
              {filteredLogs.map((log) => (
                <Card key={log.id} className="p-3 hover-elevate">
                  <div className="flex items-start gap-3">
                    <Badge 
                      variant={log.level === "ERROR" ? "destructive" : "secondary"}
                      className="text-xs font-mono"
                    >
                      {log.level}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-muted-foreground">
                          {log.timestamp}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {log.service}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium mb-1">{log.message}</p>
                      {log.details && (
                        <p className="text-xs text-muted-foreground font-mono bg-muted/50 p-2 rounded">
                          {log.details}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}