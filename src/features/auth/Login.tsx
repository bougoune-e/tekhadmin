import { useState } from "react";
import { supabase } from "@/core/api/supabaseApi";
import { isSupabaseConfigured } from "@/core/api/supabaseClient";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/shared/ui/card";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginWithGoogle = async () => {
    setError("");
    if (!isSupabaseConfigured) {
      setError("Connexion Google indisponible : configurez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.");
      return;
    }
    setLoading(true);
    try {
      const baseUrl = window.location.origin;
      sessionStorage.setItem("auth_redirect", "/admin");
      const redirectTo = `${baseUrl.replace(/\/$/, "")}/admin`;
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo, queryParams: { access_type: "offline", prompt: "consent" } } as any,
      });
      if (oauthError) {
        setError(oauthError.message);
        setLoading(false);
        return;
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inattendue");
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) {
      setError("Connexion échouée : " + err.message);
      setLoading(false);
      return;
    }
    if (data?.user) {
      const userEmail = (data.user as any)?.email?.trim().toLowerCase();
      const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS as string || "").split(",").map((e: string) => e.trim().toLowerCase()).filter(Boolean);
      const isAdmin = userEmail === "tekhswap@gmail.com" || adminEmails.includes(userEmail || "");
      navigate(isAdmin ? "/admin" : "/admin-denied");
    } else {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-dvh flex flex-col items-center justify-center p-6 bg-background">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">TEKH Admin</h1>
        <p className="text-muted-foreground text-sm mt-1">Connexion au back-office</p>
      </div>

      <Card className="w-full max-w-[400px]">
        <CardContent className="p-6 space-y-6">
          {isSupabaseConfigured && (
            <>
              <button
                type="button"
                onClick={loginWithGoogle}
                disabled={loading}
                className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-lg border border-input bg-background hover:bg-muted transition-colors disabled:opacity-70"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
                <span className="font-medium">{loading ? "Chargement…" : "Continuer avec Google"}</span>
              </button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-xs"><span className="bg-card px-4 text-muted-foreground">ou</span></div>
              </div>
            </>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Connexion…" : "Se connecter"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
