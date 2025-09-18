import { useState } from "react";
import { LogIn, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import bannerImage from "@assets/stock_images/professional_insuran_3beb0cc5.jpg";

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

// Authentication credentials determine user role and access
const credentials = {
  // Admin users
  "admin": { password: "admin123", role: "admin" as const },
  // Client users - role and client determined by username
  "client": { password: "client123", role: "client" as const, clientId: "abc-corp", clientName: "ABC Corporation" },
  "xyz-user": { password: "xyz123", role: "client" as const, clientId: "xyz-ltd", clientName: "XYZ Limited" },
  "global-user": { password: "global123", role: "client" as const, clientId: "global-ins", clientName: "Global Insurance Co" },
};

export function UserLogin({ onLogin }: UserLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    setIsLoading(true);
    console.log(`Login attempt - User: ${username}`);

    // Simulate authentication - role and client determined by credentials
    setTimeout(() => {
      const userCredentials = credentials[username as keyof typeof credentials];
      
      if (!userCredentials || userCredentials.password !== password) {
        setError("Invalid username or password");
        setIsLoading(false);
        return;
      }

      const session: UserSession = {
        id: `user-${Date.now()}`,
        username,
        role: userCredentials.role,
        clientId: userCredentials.role === "client" ? (userCredentials as any).clientId : undefined,
        clientName: userCredentials.role === "client" ? (userCredentials as any).clientName : undefined,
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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md bg-white shadow-lg border">
        <CardHeader className="text-center">
          <div className="mx-auto mb-6">
            <h1 className="text-4xl font-bold text-black mb-4" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              insurity
            </h1>
          </div>
          <CardTitle className="text-2xl text-gray-900 mb-2">OpsIntelligence Platform</CardTitle>
          <p className="text-gray-600">Insurity Infrastructure Management</p>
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


          <Button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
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
              <p><strong>XYZ Client:</strong> xyz-user / xyz123</p>
              <p><strong>Global Client:</strong> global-user / global123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}