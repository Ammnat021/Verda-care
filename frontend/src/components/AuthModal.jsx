import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { formatApiError } from "@/lib/data";
import { Leaf, Loader2 } from "lucide-react";

export function AuthModal() {
  const { authOpen, setAuthOpen, login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") await login(email, password);
      else await register(name, email, password);
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={authOpen} onOpenChange={setAuthOpen}>
      <DialogContent className="sm:max-w-md bg-bone border-sage" data-testid="auth-modal">
        <div className="flex items-center gap-2 mb-2">
          <Leaf className="h-5 w-5 text-terracotta" />
          <DialogTitle className="font-serif text-2xl text-forest">
            {mode === "login" ? "Welcome back" : "Join Verdé Care"}
          </DialogTitle>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-sage/60 p-1 mb-5">
          {["login", "signup"].map((m) => (
            <button
              key={m}
              data-testid={m === "login" ? "auth-tab-login" : "auth-tab-signup"}
              onClick={() => { setMode(m); setError(""); }}
              className={`rounded-full py-2 text-sm font-medium transition-colors duration-300 ${
                mode === m ? "bg-forest text-bone" : "text-moss hover:text-forest"
              }`}
            >
              {m === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1.5">
              <Label htmlFor="signup-name">Full name</Label>
              <Input id="signup-name" data-testid="signup-name-input" value={name}
                     onChange={(e) => setName(e.target.value)} required placeholder="Ada Vermeer"
                     className="bg-white border-sage focus-visible:ring-forest" />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor={`${mode}-email`}>Email</Label>
            <Input id={`${mode}-email`} type="email" data-testid={`${mode}-email-input`} value={email}
                   onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com"
                   className="bg-white border-sage focus-visible:ring-forest" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${mode}-password`}>Password</Label>
            <Input id={`${mode}-password`} type="password" data-testid={`${mode}-password-input`} value={password}
                   onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="••••••••"
                   className="bg-white border-sage focus-visible:ring-forest" />
          </div>
          {error && (
            <p data-testid="auth-error" className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">{error}</p>
          )}
          <Button type="submit" disabled={loading} data-testid={`${mode}-submit-button`}
                  className="w-full rounded-full bg-forest hover:bg-forest-deep text-bone py-5 transition-colors duration-300">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {mode === "login" ? "Log In" : "Create Account"}
          </Button>
        </form>
        <p className="text-xs text-moss text-center mt-2">
          By continuing you agree to our terms of care & privacy.
        </p>
      </DialogContent>
    </Dialog>
  );
}