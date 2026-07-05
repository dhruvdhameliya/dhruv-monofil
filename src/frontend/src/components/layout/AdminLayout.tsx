import { useAllChatThreads } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Shield,
  ShoppingBag,
  Tag,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/referrals", label: "Referral Codes", icon: Tag },
  { to: "/admin/employees", label: "Employees", icon: Users },
  { to: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { to: "/admin/live-support", label: "Live Support", icon: MessageSquare },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { clearAdmin } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: chatThreads } = useAllChatThreads();

  const unreadChatCount = useMemo(() => {
    if (!chatThreads) return 0;
    return (chatThreads as Array<{ unreadCount?: bigint }>).reduce(
      (sum, t) => sum + (t.unreadCount ? Number(t.unreadCount) : 0),
      0,
    );
  }, [chatThreads]);

  const handleLogout = () => {
    clearAdmin();
    toast.success("Admin signed out");
    navigate({ to: "/admin/login" });
  };

  const NavItems = () => (
    <>
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const isActive = item.end
          ? location.pathname === item.to
          : location.pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
              isActive
                ? "bg-primary text-primary-foreground shadow-subtle"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }`}
            onClick={() => setSidebarOpen(false)}
            data-ocid={`admin_nav.${item.label.toLowerCase().replace(" ", "_")}_link`}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            <span className="min-w-0 truncate">{item.label}</span>
            {item.label === "Live Support" && unreadChatCount > 0 && (
              <span className="ml-auto inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold">
                {unreadChatCount}
              </span>
            )}
            {isActive && <ChevronRight className="h-3 w-3 ml-auto" />}
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-sidebar border-r border-sidebar-border">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-primary/20 p-1.5">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-sidebar-foreground leading-none">
                ADMIN PANEL
              </p>
              <p className="font-mono text-[10px] text-muted-foreground tracking-wider mt-0.5">
                DHRUV MONOFIL
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <NavItems />
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <button
            type="button"
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-smooth"
            onClick={handleLogout}
            data-ocid="admin.logout_button"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transform transition-transform duration-300 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 text-primary" />
            <p className="font-display font-bold text-sm text-sidebar-foreground">
              ADMIN PANEL
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <NavItems />
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <button
            type="button"
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-smooth"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 h-14 bg-card border-b border-border px-4 shadow-subtle">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="text-foreground/70 hover:text-foreground"
            aria-label="Open menu"
            data-ocid="admin.mobile_menu_button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="font-display font-bold text-sm">Admin Panel</span>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
