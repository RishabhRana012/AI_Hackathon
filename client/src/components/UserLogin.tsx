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
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${bannerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Card className="w-full max-w-md bg-background/95 backdrop-blur-sm border-border/50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <img 
              src="https://insurity.com/sites/default/files/insurity-logo-fc-footer.svg" 
              alt="Insurity Logo" 
              className="h-12 mx-auto mb-2"
              onError={(e) => {
                const img = e.currentTarget;
                img.style.display = 'none';
                const fallback = img.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="hidden h-12 w-12 rounded-lg bg-primary flex items-center justify-center mx-auto">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">OpsIntelligence Platform</CardTitle>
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
              <p><strong>XYZ Client:</strong> xyz-user / xyz123</p>
              <p><strong>Global Client:</strong> global-user / global123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}