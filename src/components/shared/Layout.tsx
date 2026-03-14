import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { LayoutDashboard, ReceiptText, Settings } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      <aside className="w-full md:w-64 border-r border-border bg-card p-6 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">$</span>
          </div>
          <h1 className="font-bold text-xl tracking-tight">FinDash</h1>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow mt-6">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors">
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>
          <Link href="/transactions" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors">
            <ReceiptText className="h-5 w-5" />
            <span>Transações</span>
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors">
            <Settings className="h-5 w-5" />
            <span>Configurações</span>
          </Link>
        </nav>
        
        <div className="mt-auto">
          <ThemeToggle />
        </div>
      </aside>
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto w-full max-w-[100vw]">
        {children}
      </main>
    </div>
  );
}
