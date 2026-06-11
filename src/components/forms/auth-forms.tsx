"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/layout/brand-logo";

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <Card className="glass-card mx-auto w-full max-w-md">
      <CardHeader>
        <BrandLogo />
        <CardTitle>Masuk ke Belanjapulsa.com</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            const form = new FormData(event.currentTarget);
            const result = await signIn("credentials", {
              email: form.get("email"),
              password: form.get("password"),
              redirect: false
            });
            setLoading(false);
            if (result?.error) return toast.error("Email atau password salah");
            router.push("/dashboard");
          }}
        >
          <div className="space-y-2">
            <Label>Email</Label>
            <Input name="email" type="email" placeholder="nama@email.com" required />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input name="password" type="password" required />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" /> Ingat saya</label>
            <Link className="text-primary" href="/forgot-password">Lupa password?</Link>
          </div>
          <Button className="w-full" disabled={loading}>{loading ? "Memproses..." : "Masuk"}</Button>
          <p className="text-center text-sm text-muted-foreground">Belum punya akun? <Link className="text-primary" href="/register">Daftar</Link></p>
        </form>
      </CardContent>
    </Card>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <Card className="glass-card mx-auto w-full max-w-lg">
      <CardHeader>
        <BrandLogo />
        <CardTitle>Buat akun Belanjapulsa.com</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            const form = new FormData(event.currentTarget);
            const payload = Object.fromEntries(form.entries());
            const response = await fetch("/api/auth/register", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...payload, terms: form.get("terms") === "on" })
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) {
              setLoading(false);
              return toast.error(result.message ?? "Registrasi gagal. Periksa data Anda.");
            }
            await signIn("credentials", { email: payload.email, password: payload.password, redirect: false });
            router.push("/dashboard");
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Nama lengkap</Label><Input name="name" required /></div>
            <div className="space-y-2"><Label>Nomor HP</Label><Input name="phone" required /></div>
          </div>
          <div className="space-y-2"><Label>Email</Label><Input name="email" type="email" required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Password</Label><Input name="password" type="password" required /></div>
            <div className="space-y-2"><Label>Confirm password</Label><Input name="confirmPassword" type="password" required /></div>
          </div>
          <div className="space-y-2"><Label>Kode referral</Label><Input name="referralCode" placeholder="Opsional" /></div>
          <label className="flex items-center gap-2 text-sm"><input name="terms" type="checkbox" required /> Saya setuju dengan syarat layanan</label>
          <Button disabled={loading}>{loading ? "Membuat akun..." : "Daftar dan masuk"}</Button>
          <p className="text-center text-sm text-muted-foreground">Sudah punya akun? <Link className="text-primary" href="/login">Masuk</Link></p>
        </form>
      </CardContent>
    </Card>
  );
}
