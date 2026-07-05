import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useActiveUsers, useAllUsers } from "@/hooks/useQueries";
import type { UserProfile } from "@/types";
import { EmployeeRole } from "@/types";
import { format, formatDistanceToNow } from "date-fns";
import {
  Activity,
  Eye,
  Loader2,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const ROLE_CONFIG: Record<
  EmployeeRole,
  { label: string; desc: string; icon: React.ElementType; className: string }
> = {
  [EmployeeRole.ViewOnly]: {
    label: "View Only",
    desc: "Can view products, orders, and customers. No edit access.",
    icon: Eye,
    className: "bg-muted text-muted-foreground border-border",
  },
  [EmployeeRole.OrderManager]: {
    label: "Order Manager",
    desc: "Can view and update order statuses. Cannot edit products.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  [EmployeeRole.ProductManager]: {
    label: "Product Manager",
    desc: "Can add, edit, and delete products and pricing.",
    icon: Package,
    className: "bg-violet-500/10 text-violet-600 border-violet-500/20",
  },
  [EmployeeRole.FullAdmin]: {
    label: "Full Admin",
    desc: "Full access to all admin features including user management.",
    icon: ShieldCheck,
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  },
};

export default function AdminEmployeesPage() {
  const [open, setOpen] = useState(false);
  const [empName, setEmpName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [empRole, setEmpRole] = useState<EmployeeRole>(EmployeeRole.ViewOnly);

  const { data: users, isLoading: usersLoading } = useAllUsers();
  const { data: activeUsers, isLoading: activeLoading } = useActiveUsers();

  // Filter only employees
  const employees = (users ?? []).filter((u) => u.role.__kind__ === "Employee");

  const fmtDate = (ts: bigint) =>
    format(new Date(Number(ts / 1_000_000n)), "dd MMM yyyy");

  const fmtLastSeen = (ts: bigint) => {
    const ms = Number(ts / 1_000_000n);
    if (ms === 0) return "Never";
    return formatDistanceToNow(new Date(ms), { addSuffix: true });
  };

  const getRoleBadge = (user: UserProfile) => {
    if (user.role.__kind__ !== "Employee") return null;
    const role = user.role.Employee as EmployeeRole;
    const cfg = ROLE_CONFIG[role];
    if (!cfg) return null;
    const Icon = cfg.icon;
    return (
      <Badge variant="outline" className={`text-xs gap-1 ${cfg.className}`}>
        <Icon className="h-2.5 w-2.5" />
        {cfg.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6" data-ocid="admin_employees.page">
      {/* Active Users section */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-500" />
          <h2 className="font-display font-semibold text-sm text-foreground">
            Active Users
          </h2>
          <Badge
            variant="outline"
            className="ml-auto text-xs bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
          >
            {activeUsers?.length ?? 0} online
          </Badge>
        </div>
        {activeLoading ? (
          <div className="p-4 space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-10 rounded-lg" />
            ))}
          </div>
        ) : !activeUsers || activeUsers.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-8 text-muted-foreground"
            data-ocid="admin_employees.active_users_empty_state"
          >
            <Activity className="h-8 w-8 mb-2 opacity-30" />
            <p className="text-sm">No users currently active</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {["User", "Email", "Last Seen", "Role"].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {activeUsers.map((u, i) => (
                  <tr
                    key={String(u.id)}
                    className="hover:bg-muted/30 transition-colors"
                    data-ocid={`admin_employees.active_user.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-emerald-600">
                              {u.email.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-card" />
                        </div>
                        <p className="font-medium text-foreground text-sm">
                          {u.email}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {u.email}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {fmtLastSeen(u.lastSeen)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="text-xs bg-muted text-muted-foreground border-border"
                      >
                        User
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Employees header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Employees
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {employees.length} team members
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 font-semibold"
              data-ocid="admin_employees.add_button"
            >
              <Plus className="h-4 w-4" /> Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent
            className="max-w-md"
            data-ocid="admin_employees.dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-display">Add Employee</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">Full Name</Label>
                <Input
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  placeholder="e.g. Ravi Kumar"
                  data-ocid="admin_employees.name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">Email Address</Label>
                <Input
                  type="email"
                  value={empEmail}
                  onChange={(e) => setEmpEmail(e.target.value)}
                  placeholder="employee@company.com"
                  data-ocid="admin_employees.email_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">Role</Label>
                <Select
                  value={empRole}
                  onValueChange={(v) => setEmpRole(v as EmployeeRole)}
                >
                  <SelectTrigger data-ocid="admin_employees.role_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(ROLE_CONFIG).map(([value, cfg]) => (
                      <SelectItem key={value} value={value}>
                        <span className="font-medium">{cfg.label}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {empRole && ROLE_CONFIG[empRole] && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {ROLE_CONFIG[empRole].desc}
                  </p>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                data-ocid="admin_employees.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => {
                  toast.info(`Employee invitation sent to ${empEmail}`);
                  setOpen(false);
                  setEmpName("");
                  setEmpEmail("");
                  setEmpRole(EmployeeRole.ViewOnly);
                }}
                disabled={!empName || !empEmail}
                className="gap-2"
                data-ocid="admin_employees.confirm_button"
              >
                <Users className="h-4 w-4" />
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Roles legend */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(ROLE_CONFIG).map(([key, cfg]) => {
          const Icon = cfg.icon;
          return (
            <div key={key} className={`border rounded-xl p-4 ${cfg.className}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className="h-4 w-4" />
                <p className="font-semibold text-sm">{cfg.label}</p>
              </div>
              <p className="text-xs opacity-80">{cfg.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Employees table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {usersLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : employees.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-14 text-muted-foreground"
            data-ocid="admin_employees.empty_state"
          >
            <Users className="h-12 w-12 mb-3 opacity-30" />
            <p className="font-medium">No employees yet</p>
            <p className="text-sm mt-1">
              Add team members to help manage the store
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "Employee",
                    "Email",
                    "Role",
                    "Joined",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {employees.map((emp, i) => (
                  <tr
                    key={String(emp.id)}
                    className="hover:bg-muted/30 transition-colors"
                    data-ocid={`admin_employees.item.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {emp.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <p className="font-medium text-foreground text-sm">
                          {emp.name}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {emp.email}
                    </td>
                    <td className="px-4 py-3">{getRoleBadge(emp)}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {fmtDate(emp.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs"
                      >
                        Active
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-muted-foreground hover:text-destructive"
                        data-ocid={`admin_employees.deactivate_button.${i + 1}`}
                        onClick={() =>
                          toast.error(
                            "Deactivation is managed through role assignment",
                          )
                        }
                      >
                        Deactivate
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* All users summary */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              Registered Users
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Total customers with accounts on the platform
            </p>
          </div>
          <div className="text-right">
            <p className="font-display font-bold text-2xl text-foreground">
              {users?.length ?? 0}
            </p>
            <p className="text-xs text-muted-foreground">total registered</p>
          </div>
        </div>
      </div>
    </div>
  );
}
