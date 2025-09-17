import { useState } from "react";
import { LogIn, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

export interface UserSession {
  id: string;
  username: string;
  role: "admin" | "client";
  clientId?: string;
  clientName?: string;
}

interface UserLoginProps {
  onLogin: (session: UserSession) => void;
}

// Mock client data for login
const availableClients = [
  { id: "abc-corp", name: "ABC Corporation" },
  { id: "xyz-ltd", name: "XYZ Limited" },
  { id: "global-ins", name: "Global Insurance Co" },
  { id: "secure-fin", name: "Secure Financial" },
]; // todo: remove mock functionality

export function UserLogin({ onLogin }: UserLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"admin" | "client">("client");
  const [selectedClient, setSelectedClient] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    if (selectedRole === "client" && !selectedClient) {
      setError("Please select your client organization");
      return;
    }

    setIsLoading(true);
    console.log(`Login attempt - User: ${username}, Role: ${selectedRole}, Client: ${selectedClient}`);

    // Simulate authentication
    setTimeout(() => {
      const clientInfo = selectedRole === "client" && selectedClient 
        ? availableClients.find(c => c.id === selectedClient)
        : undefined;

      const session: UserSession = {
        id: `user-${Date.now()}`,
        username,
        role: selectedRole,
        clientId: selectedRole === "client" ? selectedClient : undefined,
        clientName: clientInfo?.name,
      };

      setIsLoading(false);
      onLogin(session);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto h-12 w-12 rounded-lg bg-primary flex items-center justify-center mb-4">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">DevOps AI Dashboard</CardTitle>
          <p className="text-muted-foreground">Insurity Infrastructure Management</p>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              data-testid="input-username"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              data-testid="input-password"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Access Level</Label>
            <Select value={selectedRole} onValueChange={(value: "admin" | "client") => setSelectedRole(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="client">Client Access</SelectItem>
                <SelectItem value="admin">Administrator</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedRole === "client" && (
            <div className="space-y-2">
              <Label htmlFor="client">Client Organization</Label>
              <Select value={selectedClient} onValueChange={setSelectedClient}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your organization" />
                </SelectTrigger>
                <SelectContent>
                  {availableClients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full"
            data-testid="button-login"
          >
            {isLoading ? (
              <>
                <User className="mr-2 h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </>
            )}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-xs">
              <p><strong>Admin:</strong> admin / admin123</p>
              <p><strong>Client:</strong> client / client123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}