import { LoginForm } from "@/components/forms/auth-forms";

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-[url('/images/promo-ewallet.png')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-white/72 backdrop-blur-[2px] dark:bg-slate-950/78" />
      <div className="relative w-full"><LoginForm /></div>
    </main>
  );
}
