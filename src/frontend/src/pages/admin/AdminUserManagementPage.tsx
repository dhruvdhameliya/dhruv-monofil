import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useActiveSessionCount,
  useRoleDistribution,
  useUpdateUserRole,
} from "@/hooks/useQueries";
import type { FrontendUserRole } from "@/types";
import {
  Activity,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  MoreHorizontal,
  Pencil,
  Search,
  Shield,
  UserX,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

interface MockUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  registrationDate: Date;
  role: FrontendUserRole;
  isNew: boolean;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_USERS: MockUser[] = [
  {
    id: "usr-001",
    name: "Rajesh Patel",
    email: "rajesh.patel@ambikaemb.com",
    avatar: "https://ui-avatars.com/api/?name=Rajesh+Patel&background=random",
    registrationDate: new Date("2024-03-15T10:32:00"),
    role: "admin",
    isNew: false,
  },
  {
    id: "usr-002",
    name: "Priya Sharma",
    email: "priya.sharma@dhruvmonofil.com",
    avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=random",
    registrationDate: new Date("2024-01-20T14:15:00"),
    role: "admin",
    isNew: false,
  },
  {
    id: "usr-003",
    name: "Amit Kumar",
    email: "amit.kumar@textilehub.in",
    avatar: "https://ui-avatars.com/api/?name=Amit+Kumar&background=random",
    registrationDate: new Date("2024-06-08T09:45:00"),
    role: "manager",
    isNew: false,
  },
  {
    id: "usr-004",
    name: "Sneha Desai",
    email: "sneha.desai@suratthreads.com",
    avatar: "https://ui-avatars.com/api/?name=Sneha+Desai&background=random",
    registrationDate: new Date("2024-08-22T16:20:00"),
    role: "manager",
    isNew: false,
  },
  {
    id: "usr-005",
    name: "Vikram Mehta",
    email: "vikram.mehta@embroideryworks.in",
    avatar: "https://ui-avatars.com/api/?name=Vikram+Mehta&background=random",
    registrationDate: new Date("2024-11-05T11:10:00"),
    role: "manager",
    isNew: false,
  },
  {
    id: "usr-006",
    name: "Ananya Iyer",
    email: "ananya.iyer@fashionstudio.com",
    avatar: "https://ui-avatars.com/api/?name=Ananya+Iyer&background=random",
    registrationDate: new Date("2025-01-12T08:55:00"),
    role: "standard",
    isNew: false,
  },
  {
    id: "usr-007",
    name: "Rohan Gupta",
    email: "rohan.gupta@stitchcraft.in",
    avatar: "https://ui-avatars.com/api/?name=Rohan+Gupta&background=random",
    registrationDate: new Date("2025-02-28T13:40:00"),
    role: "standard",
    isNew: false,
  },
  {
    id: "usr-008",
    name: "Divya Nair",
    email: "divya.nair@keralatextiles.com",
    avatar: "https://ui-avatars.com/api/?name=Divya+Nair&background=random",
    registrationDate: new Date("2025-04-10T15:25:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-009",
    name: "Karan Singh",
    email: "karan.singh@punjabembroidery.in",
    avatar: "https://ui-avatars.com/api/?name=Karan+Singh&background=random",
    registrationDate: new Date("2025-05-18T10:05:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-010",
    name: "Meera Joshi",
    email: "meera.joshi@mumbaithreads.com",
    avatar: "https://ui-avatars.com/api/?name=Meera+Joshi&background=random",
    registrationDate: new Date("2025-06-22T09:30:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-011",
    name: "Arjun Reddy",
    email: "arjun.reddy@hyderabadtextiles.in",
    avatar: "https://ui-avatars.com/api/?name=Arjun+Reddy&background=random",
    registrationDate: new Date("2025-07-14T14:50:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-012",
    name: "Pooja Verma",
    email: "pooja.verma@delhistitch.com",
    avatar: "https://ui-avatars.com/api/?name=Pooja+Verma&background=random",
    registrationDate: new Date("2025-08-05T11:20:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-013",
    name: "Sanjay Malhotra",
    email: "sanjay.malhotra@jaipurweaves.in",
    avatar:
      "https://ui-avatars.com/api/?name=Sanjay+Malhotra&background=random",
    registrationDate: new Date("2025-09-19T16:45:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-014",
    name: "Lakshmi Prasad",
    email: "lakshmi.prasad@chennaifabrics.com",
    avatar: "https://ui-avatars.com/api/?name=Lakshmi+Prasad&background=random",
    registrationDate: new Date("2025-10-30T08:15:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-015",
    name: "Mohammed Ali",
    email: "mohammed.ali@bangaloreemb.com",
    avatar: "https://ui-avatars.com/api/?name=Mohammed+Ali&background=random",
    registrationDate: new Date("2025-11-25T12:35:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-016",
    name: "Neha Kapoor",
    email: "neha.kapoor@indorefashion.in",
    avatar: "https://ui-avatars.com/api/?name=Neha+Kapoor&background=random",
    registrationDate: new Date("2025-12-10T10:00:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-017",
    name: "Deepak Choudhary",
    email: "deepak.choudhary@noidatextiles.com",
    avatar:
      "https://ui-avatars.com/api/?name=Deepak+Choudhary&background=random",
    registrationDate: new Date("2026-01-05T09:10:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-018",
    name: "Ritu Agarwal",
    email: "ritu.agarwal@ahmedabadstitch.in",
    avatar: "https://ui-avatars.com/api/?name=Ritu+Agarwal&background=random",
    registrationDate: new Date("2026-02-14T14:25:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-019",
    name: "Suresh Babu",
    email: "suresh.babu@coimbatorethread.com",
    avatar: "https://ui-avatars.com/api/?name=Suresh+Babu&background=random",
    registrationDate: new Date("2026-03-22T11:50:00"),
    role: "standard",
    isNew: true,
  },
  {
    id: "usr-020",
    name: "Kavita Menon",
    email: "kavita.menon@puneembroidery.in",
    avatar: "https://ui-avatars.com/api/?name=Kavita+Menon&background=random",
    registrationDate: new Date("2026-04-18T15:40:00"),
    role: "standard",
    isNew: true,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(date: Date): string {
  return `${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })} · ${date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

function getRoleLabel(role: FrontendUserRole): string {
  switch (role) {
    case "admin":
      return "Administrator";
    case "manager":
      return "Manager / Editor";
    case "standard":
      return "Standard User";
    default:
      return "User";
  }
}

function getRoleBadgeClass(role: FrontendUserRole): string {
  switch (role) {
    case "admin":
      return "bg-red-500/10 text-red-400 border-red-500/20";
    case "manager":
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    case "standard":
      return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    default:
      return "bg-gray-500/10 text-gray-400 border-gray-500/20";
  }
}

function getRoleDescription(role: FrontendUserRole): string {
  switch (role) {
    case "admin":
      return "Full access to all features";
    case "manager":
      return "View analytics, orders, content; cannot edit styles or delete users";
    case "standard":
      return "Personal dashboard only";
    default:
      return "";
  }
}

// ─── Components ──────────────────────────────────────────────────────────────

function MetricCard({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  trendUp,
  pulse,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  subtext?: string;
  trend?: string;
  trendUp?: boolean;
  pulse?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border/40 bg-[#0F0F15] p-6"
      data-ocid="metric.card"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {value}
          </p>
          {subtext && (
            <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
          )}
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={`text-xs font-semibold ${
                  trendUp ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {trend}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          {pulse && (
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function RoleSelect({
  user,
  onRoleChange,
}: {
  user: MockUser;
  onRoleChange: (
    userId: string,
    newRole: FrontendUserRole,
    name: string,
  ) => void;
}) {
  const [open, setOpen] = useState(false);

  const roles: FrontendUserRole[] = ["admin", "manager", "standard"];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 hover:opacity-80 ${getRoleBadgeClass(user.role)}`}
        data-ocid="user.role.toggle"
      >
        {getRoleLabel(user.role)}
        <ArrowUpDown className="h-3 w-3 opacity-60" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            onKeyDown={(e) =>
              e.key === "Enter" || e.key === " " ? setOpen(false) : undefined
            }
            role="button"
            tabIndex={0}
          />
          <div className="absolute right-0 z-50 mt-1 w-64 rounded-lg border border-border/40 bg-[#1a1a22] py-1 shadow-xl">
            {roles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  onRoleChange(user.id, role, user.name);
                  setOpen(false);
                }}
                className={`flex w-full flex-col items-start px-3 py-2 text-left text-sm transition-colors hover:bg-white/5 ${
                  user.role === role ? "bg-white/5" : ""
                }`}
                data-ocid={`user.role.option.${role}`}
              >
                <span
                  className={`font-medium ${
                    role === "admin"
                      ? "text-red-400"
                      : role === "manager"
                        ? "text-blue-400"
                        : "text-gray-400"
                  }`}
                >
                  {getRoleLabel(role)}
                </span>
                <span className="mt-0.5 text-xs text-muted-foreground">
                  {getRoleDescription(role)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuickActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
          data-ocid="user.actions.menu"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48 border-border/40 bg-[#1a1a22]"
      >
        <DropdownMenuItem
          className="text-foreground focus:bg-white/5 focus:text-foreground"
          data-ocid="user.action.view_profile"
        >
          <Eye className="mr-2 h-4 w-4" />
          View Profile
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-foreground focus:bg-white/5 focus:text-foreground"
          data-ocid="user.action.edit_details"
        >
          <Pencil className="mr-2 h-4 w-4" />
          Edit Details
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-red-400 focus:bg-white/5 focus:text-red-400"
          data-ocid="user.action.suspend"
        >
          <UserX className="mr-2 h-4 w-4" />
          Suspend Account
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function AdminUserManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState<MockUser[]>(MOCK_USERS);

  const updateRoleMutation = useUpdateUserRole();
  const { data: activeSessionCount } = useActiveSessionCount();
  const { data: roleDistribution } = useRoleDistribution();

  const pageSize = 10;

  // Role distribution from backend or fallback to mock
  const distribution = roleDistribution
    ? {
        admin: Number((roleDistribution as { admin?: bigint }).admin ?? 3n),
        manager: Number(
          (roleDistribution as { manager?: bigint }).manager ?? 5n,
        ),
        standard: Number(
          (roleDistribution as { standard?: bigint }).standard ?? 1232n,
        ),
      }
    : { admin: 3, manager: 5, standard: 1232 };

  const activeSessions = activeSessionCount ? Number(activeSessionCount) : 47;
  const totalUsers = 1240;

  // Filter & sort users
  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      );
    }

    // Role filter
    if (roleFilter !== "all") {
      result = result.filter((u) => u.role === roleFilter);
    }

    // Sort
    switch (sortBy) {
      case "date-desc":
        result.sort(
          (a, b) => b.registrationDate.getTime() - a.registrationDate.getTime(),
        );
        break;
      case "date-asc":
        result.sort(
          (a, b) => a.registrationDate.getTime() - b.registrationDate.getTime(),
        );
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  }, [users, searchQuery, roleFilter, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredUsers.length);

  function handleRoleChange(
    userId: string,
    newRole: FrontendUserRole,
    name: string,
  ) {
    // Optimistic update
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)),
    );

    // Call mutation
    updateRoleMutation.mutate(
      { userId, newRole },
      {
        onSuccess: () => {
          toast.success(
            `Success: ${name}'s role updated to ${getRoleLabel(newRole)}`,
          );
        },
        onError: () => {
          // Revert on error
          setUsers((prev) =>
            prev.map((u) =>
              u.id === userId
                ? {
                    ...u,
                    role: users.find((x) => x.id === userId)?.role ?? u.role,
                  }
                : u,
            ),
          );
        },
      },
    );
  }

  function handleClearSearch() {
    setSearchQuery("");
    setCurrentPage(1);
  }

  return (
    <div className="min-h-screen bg-[#0F0F15] p-6" data-ocid="admin.users.page">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          User Management
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage registered users, assign roles, and monitor account activity
        </p>
      </motion.div>

      {/* Metrics Row */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <MetricCard
          icon={Users}
          label="Total Registered Users"
          value={totalUsers.toLocaleString()}
          trend="+12% this week"
          trendUp
        />
        <MetricCard
          icon={Activity}
          label="Active Sessions"
          value={activeSessions.toString()}
          subtext="Currently Online"
          pulse
        />
        <MetricCard
          icon={Shield}
          label="Role Distribution"
          value={`${distribution.admin + distribution.manager + distribution.standard}`}
          subtext={`Admin: ${distribution.admin} | Manager/Editor: ${distribution.manager} | Standard: ${distribution.standard}`}
        />
      </div>

      {/* Table Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-xl border border-border/40 bg-[#0F0F15]"
        data-ocid="users.table.panel"
      >
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-border/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 pr-9 bg-[#1a1a22] border-border/40 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/30"
              data-ocid="users.search_input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Role Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select
                value={roleFilter}
                onValueChange={(v) => {
                  setRoleFilter(v);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger
                  className="w-[160px] bg-[#1a1a22] border-border/40 text-foreground text-sm"
                  data-ocid="users.filter.select"
                >
                  <SelectValue placeholder="Filter by Role" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a22] border-border/40">
                  <SelectItem
                    value="all"
                    className="text-foreground focus:bg-white/5"
                  >
                    All Roles
                  </SelectItem>
                  <SelectItem
                    value="admin"
                    className="text-foreground focus:bg-white/5"
                  >
                    Administrator
                  </SelectItem>
                  <SelectItem
                    value="manager"
                    className="text-foreground focus:bg-white/5"
                  >
                    Manager / Editor
                  </SelectItem>
                  <SelectItem
                    value="standard"
                    className="text-foreground focus:bg-white/5"
                  >
                    Standard User
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <Select
              value={sortBy}
              onValueChange={(v) => {
                setSortBy(v);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger
                className="w-[180px] bg-[#1a1a22] border-border/40 text-foreground text-sm"
                data-ocid="users.sort.select"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a22] border-border/40">
                <SelectItem
                  value="date-desc"
                  className="text-foreground focus:bg-white/5"
                >
                  Registration Date ↓
                </SelectItem>
                <SelectItem
                  value="date-asc"
                  className="text-foreground focus:bg-white/5"
                >
                  Registration Date ↑
                </SelectItem>
                <SelectItem
                  value="name-asc"
                  className="text-foreground focus:bg-white/5"
                >
                  Name A-Z
                </SelectItem>
                <SelectItem
                  value="name-desc"
                  className="text-foreground focus:bg-white/5"
                >
                  Name Z-A
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40 bg-[#1a1a22]/50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  User Info
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Contact
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Registration Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Current Role
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Search className="h-10 w-10 text-muted-foreground/40" />
                      <p className="text-sm text-muted-foreground">
                        No users found matching your search
                      </p>
                      <button
                        type="button"
                        onClick={handleClearSearch}
                        className="text-sm text-primary hover:underline"
                        data-ocid="users.clear_search"
                      >
                        Clear search
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user, idx) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-b border-border/20 transition-colors duration-150 hover:bg-white/5"
                    data-ocid={`users.item.${idx + 1}`}
                  >
                    {/* User Info */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-10 w-10 rounded-full object-cover ring-1 ring-border/40"
                          loading="lazy"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-foreground">
                              {user.name}
                            </span>
                            {user.isNew && (
                              <Badge
                                variant="secondary"
                                className="bg-amber-500/10 text-amber-400 border-amber-500/20 text-[10px] px-1.5 py-0"
                              >
                                NEW
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {user.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-4 py-3">
                      <span className="text-sm text-muted-foreground">
                        {user.email}
                      </span>
                    </td>

                    {/* Registration Date */}
                    <td className="px-4 py-3">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(user.registrationDate)}
                      </span>
                    </td>

                    {/* Current Role */}
                    <td className="px-4 py-3">
                      <RoleSelect user={user} onRoleChange={handleRoleChange} />
                    </td>

                    {/* Quick Actions */}
                    <td className="px-4 py-3 text-right">
                      <QuickActions />
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredUsers.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-4 border-t border-border/40 px-4 py-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {startIndex}–{endIndex}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filteredUsers.length.toLocaleString()}
              </span>{" "}
              users
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/40 bg-[#1a1a22] text-foreground transition-colors hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                data-ocid="users.pagination_prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                      page === currentPage
                        ? "bg-primary text-primary-foreground"
                        : "border border-border/40 bg-[#1a1a22] text-foreground hover:bg-white/5"
                    }`}
                    data-ocid={`users.pagination.page.${page}`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/40 bg-[#1a1a22] text-foreground transition-colors hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                data-ocid="users.pagination_next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
