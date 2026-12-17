import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  CreditCard,
  CalendarRange,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Target,
  Layers,
  PieChart as PieIcon,
  CalendarClock,
  Trophy,
  Clock,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  Cell,
  PieChart,
  Pie,
} from "recharts";

import { HeroCard } from "../components/dashboard/HeroCard";
import { AiInsightsCard } from "../components/ai/AiInsightsCard";

import {
  Card,
  SectionHeading,
  Badge,
  Tabs,
  Skeleton,
  Avatar,
} from "../components/ui";

import {
  analyticsApi,
  contactsApi,
  leadsApi,
  tasksApi,
} from "../lib/services";

import { currency } from "../lib/format";

import {
  STAGE_STYLES,
  PRIORITY_STYLES,
} from "../lib/constants";

import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

// Dashboard chart colors
const SOURCE_COLORS = [
  "#0ea5e9",
  "#38bdf8",
  "#0369a1",
  "#7dd3fc",
  "#0284c7",
  "#bae6fd",
];

const IST_OFFSET = 330 * 60 * 1000;

// Exact Indian currency format
function exactCurrency(value = 0) {
  return `Rs. ${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

// Indian calendar date
function indiaDateKey(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Date(date.getTime() + IST_OFFSET)
    .toISOString()
    .slice(0, 10);
}

// Indian date display
function indianDate(value) {
  const key = indiaDateKey(value);

  if (!key) return "—";

  return key.split("-").reverse().join("/");
}

// Indian time display
function indianTime(value) {
  if (!value) return "—";

  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

// Determine task due date status
function getDueStatus(value) {
  const due = indiaDateKey(value);
  const today = indiaDateKey(new Date());

  if (!due) return "No due date";
  if (due < today) return "Overdue";
  if (due === today) return "Today";

  return "Upcoming";
}

// Dynamic growth indicator
function GrowthBadge({ value, suffix = "%" }) {
  if (value === null || value === undefined) {
    return (
      <span className="text-xs text-ink-soft">
        No comparison
      </span>
    );
  }

  const positive = value > 0;
  const negative = value < 0;

  return (
    <Badge
      className={cn(
        "inline-flex items-center gap-1",
        positive && "bg-emerald-50 text-emerald-700",
        negative && "bg-rose-50 text-rose-700",
        !positive && !negative &&
        "bg-slate-100 text-slate-600"
      )}
    >
      {positive && (
        <ArrowUpRight className="h-3 w-3" />
      )}

      {negative && (
        <ArrowDownRight className="h-3 w-3" />
      )}

      {positive ? "+" : ""}
      {value}
      {suffix}
    </Badge>
  );
}

// Main Dashboard
export default function Dashboard() {
  const { user } = useAuth();

  const [data, setData] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [leads, setLeads] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [range, setRange] = useState("monthly");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);

  const userId = user?.id ?? user?._id;

  // Fetch real dashboard data
  useEffect(() => {
    let active = true;

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          overviewRes,
          contactsRes,
          leadsRes,
          tasksRes,
        ] = await Promise.all([
          analyticsApi.overview(),
          contactsApi.list(),
          leadsApi.list(),
          tasksApi.list(),
        ]);

        if (!active) return;

        if (!overviewRes?.stats) {
          throw new Error("Invalid analytics response");
        }

        setData(overviewRes);
        setContacts(contactsRes.contacts ?? []);
        setLeads(leadsRes.leads ?? []);
        setTasks(tasksRes.tasks ?? []);

      } catch (err) {
        if (!active) return;

        setData(null);
        setContacts([]);
        setLeads([]);
        setTasks([]);

        setError(
          err.message || "Unable to load dashboard"
        );

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      active = false;
    };
  }, [reload, userId]);

  // Refresh dashboard after creating a lead
  const refreshDashboard = () => {
    setReload((previous) => previous + 1);
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <Card className="p-10 text-center">
        <AlertTriangle
          className="mx-auto h-10 w-10 text-rose-500"
        />

        <h2 className="mt-4 text-lg font-semibold text-ink">
          Unable to load dashboard
        </h2>

        <p className="mt-2 text-sm text-ink-soft">
          {error}
        </p>

        <button
          onClick={refreshDashboard}
          className="brand-gradient mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-white"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      </Card>
    );
  }

  const stats = data.stats;

  const isAnnual = range === "annually";

  const selectedTrend = isAnnual
    ? data.annualTrend ?? []
    : data.trend ?? [];

  const firstPeriod = selectedTrend[0];
  const lastPeriod =
    selectedTrend[selectedTrend.length - 1];

  const rangeLabel = !selectedTrend.length
    ? "No data"
    : isAnnual
      ? `${firstPeriod.year} – ${lastPeriod.year}`
      : `${firstPeriod.month} ${firstPeriod.year} – ${lastPeriod.month} ${lastPeriod.year}`;

  return (
    <div className="space-y-6">

      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-[2.5rem]">
          Welcome Back,{" "}
          <span className="text-ink-soft">
            {user?.name?.split(" ")[0]}
          </span>
        </h1>

        <div className="flex flex-wrap items-center gap-3">

          <div className="hidden items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-medium text-ink-soft shadow-[var(--shadow-soft)] sm:flex">
            <CalendarRange className="h-4 w-4" />
            {rangeLabel}
          </div>

          <button
            onClick={refreshDashboard}
            title="Refresh dashboard"
            aria-label="Refresh dashboard"
            className="rounded-full border border-line bg-surface p-3 transition hover:bg-surface-muted"
          >
            <RefreshCw className="h-4 w-4" />
          </button>

          <Link
            to="/leads"
            className="brand-gradient brand-gradient-hover inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white shadow-sm transition"
          >
            <Plus className="h-4 w-4" />
            Add New Lead
          </Link>

        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">

        {/* Left Column */}
        <div className="min-w-0 space-y-5 lg:col-span-3">

          <HeroCard
            value={stats.pipelineValue}
            label="Open pipeline value"
          />

          {/* Weekly Revenue */}
          <Card className="p-5">
            <p className="text-sm text-ink-soft">
              Weekly Revenue
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">

              <p
                className="font-display text-2xl font-bold text-ink"
                title={exactCurrency(stats.weeklyRevenue)}
              >
                {currency(stats.weeklyRevenue, {
                  compact: true,
                })}
              </p>

              <GrowthBadge
                value={
                  stats.previousWeeklyRevenue === 0
                    ? null
                    : stats.revenueGrowth
                }
              />

            </div>

            <p className="mt-2 text-xs text-ink-soft">
              Last 7 days
            </p>

            <p className="mt-1 text-xs text-ink-soft">
              Previous 7 days{" "}
              {exactCurrency(stats.previousWeeklyRevenue)}
            </p>
          </Card>

          {/* Conversion Rate */}
          <Card className="p-6">

            <SectionHeading
              icon={Target}
              title="Conversion"
              subtitle="Overall win rate"
            />

            <div className="mt-4 flex items-center gap-2">
              <p className="font-display text-3xl font-bold text-ink">
                {stats.conversionRate ?? 0}
                <span className="text-xl text-ink-soft">
                  %
                </span>
              </p>
            </div>

            <p className="mt-2 text-sm text-ink-soft">
              {stats.totalLeads ?? 0} leads ·{" "}
              {stats.openTasks ?? 0} open tasks
            </p>

            <p className="mt-1 text-xs text-ink-soft">
              {stats.wonDeals ?? 0} won ·{" "}
              {stats.lostDeals ?? 0} lost
            </p>

            <div className="mt-4 border-t border-line pt-3">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-xs text-ink-soft">
                  Last 7 days
                </span>

                <span className="text-sm font-semibold text-ink">
                  {stats.weeklyConversionRate == null
                    ? "No dated deals"
                    : `${stats.weeklyConversionRate}%`}
                </span>

              </div>

              {stats.conversionGrowth != null && (
                <div className="mt-2 flex items-center gap-2">
                  <GrowthBadge
                    value={stats.conversionGrowth}
                    suffix=" pp"
                  />

                  <span className="text-xs text-ink-soft">
                    vs previous 7 days
                  </span>
                </div>
              )}

            </div>
          </Card>

          <UpcomingTasks tasks={tasks} />

          <TopContactsCard contacts={contacts} />

        </div>

        {/* Middle Column */}
        <div className="min-w-0 space-y-5 lg:col-span-6">

          {/* Pipeline Engagement */}
          <Card className="p-6">

            <SectionHeading
              icon={CreditCard}
              title="Pipeline Engagement"
              subtitle={
                isAnnual
                  ? "New leads per year"
                  : "New leads per month"
              }
              action={
                <Tabs
                  value={range}
                  onChange={setRange}
                  tabs={[
                    {
                      value: "monthly",
                      label: "Monthly",
                    },
                    {
                      value: "annually",
                      label: "Annually",
                    },
                  ]}
                />
              }
            />

            <div className="mt-4">
              <EngagementChart trend={selectedTrend} />
            </div>

          </Card>

          {/* Recent Lead Activity */}
          <Card className="p-6">

            <SectionHeading
              title="Lead Activity"
              subtitle="Recently updated leads"
              to="/leads"
            />

            <div className="mt-4">
              <ActivityTable
                leads={data.recentLeads ?? []}
              />
            </div>

          </Card>

          <PipelineByStage
            pipeline={data.pipeline ?? []}
          />

        </div>

        {/* Right Column */}
        <div className="min-w-0 space-y-5 lg:col-span-3">

          {/* Total Revenue */}
          <Card className="p-6">

            <SectionHeading
              title="Revenue Goal"
              subtitle="Closed-won total"
              to="/pipeline"
            />

            <p className="mt-4 text-center text-sm text-ink-soft">
              Total Won
            </p>

            <p className="break-words text-center font-display text-2xl font-bold tracking-tight text-ink xl:text-3xl">
              {exactCurrency(stats.revenueWon)}
            </p>

            <p className="mt-2 text-center text-xs text-ink-soft">
              {isAnnual
                ? "Annual revenue trend"
                : "Monthly revenue trend"}
            </p>

            <BalanceChart trend={selectedTrend} />

            {stats.undatedWonCount > 0 && (
              <div className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                {stats.undatedWonCount} won deals worth{" "}
                {exactCurrency(stats.undatedWonValue)}{" "}
                have no recorded winning date.
                Included in total revenue but excluded
                from dated trends.
              </div>
            )}

            <div className="mt-4 flex items-center gap-2">

              <Link
                to="/leads"
                className="brand-gradient brand-gradient-hover inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-white transition"
              >
                <Plus className="h-4 w-4" />
                Add Lead
              </Link>

              <Link
                to="/tasks"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-line text-sm font-medium text-ink transition hover:bg-surface-muted"
              >
                <CheckCircle2 className="h-4 w-4" />
                Task
              </Link>

            </div>

          </Card>

          <AiInsightsCard />

          <LeadsBySource leads={leads} />

          <TopDeals leads={leads} />

        </div>
      </div>
    </div>
  );
}

// Pipeline distribution
function PipelineByStage({ pipeline }) {
  const totalValue = pipeline.reduce(
    (sum, stage) => sum + (stage.value ?? 0),
    0
  );

  return (
    <Card className="p-6">

      <SectionHeading
        icon={Layers}
        title="Pipeline by Stage"
        subtitle="Deal value across each stage"
        to="/pipeline"
      />

      <div className="mt-5 space-y-5">

        {pipeline.map((stage) => {
          const style =
            STAGE_STYLES[stage.stage] ||
            STAGE_STYLES.New;

          const percentage = totalValue
            ? (stage.value / totalValue) * 100
            : 0;

          return (
            <div key={stage.stage}>

              <div className="mb-2 flex items-center justify-between gap-2">

                <div className="flex items-center gap-2 text-sm font-medium text-ink">

                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      style.dot
                    )}
                  />

                  {stage.stage}

                  <span className="text-ink-soft">
                    · {stage.count}
                  </span>

                </div>

                <div className="text-sm font-semibold text-ink">

                  <span title={exactCurrency(stage.value)}>
                    {currency(stage.value, {
                      compact: true,
                    })}
                  </span>

                  <span className="ml-2 text-xs text-ink-soft">
                    {Math.round(percentage)}%
                  </span>

                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    style.bar
                  )}
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>

            </div>
          );
        })}

      </div>
    </Card>
  );
}

// Leads by source
function LeadsBySource({ leads }) {
  const grouped = new Map();

  leads.forEach((lead) => {
    const source = lead.source || "Other";

    grouped.set(
      source,
      (grouped.get(source) || 0) + 1
    );
  });

  const dataset = Array.from(
    grouped,
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <Card className="p-6">

      <SectionHeading
        icon={PieIcon}
        title="Leads by Source"
        subtitle="Where leads come from"
      />

      {dataset.length === 0 ? (
        <p className="py-10 text-center text-sm text-ink-soft">
          No leads yet.
        </p>
      ) : (
        <>
          <div className="relative mt-4 h-44">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={dataset}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={
                    dataset.length > 1 ? 3 : 0
                  }
                  stroke="none"
                >
                  {dataset.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={
                        SOURCE_COLORS[
                        index % SOURCE_COLORS.length
                        ]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-ink">
                {leads.length}
              </span>

              <span className="text-xs text-ink-soft">
                Leads
              </span>
            </div>

          </div>

          <div className="mt-4 space-y-2">

            {dataset.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-2">

                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        SOURCE_COLORS[
                        index % SOURCE_COLORS.length
                        ],
                    }}
                  />

                  <span className="text-ink-soft">
                    {item.name}
                  </span>

                </div>

                <span className="font-semibold text-ink">
                  {item.value}
                </span>

              </div>
            ))}

          </div>
        </>
      )}
    </Card>
  );
}

// Upcoming and overdue follow-ups
function UpcomingTasks({ tasks }) {
  const upcoming = tasks
    .filter((task) => task.status !== "Completed")
    .sort((a, b) => {
      const first =
        indiaDateKey(a.dueDate) || "9999-12-31";

      const second =
        indiaDateKey(b.dueDate) || "9999-12-31";

      return first.localeCompare(second);
    })
    .slice(0, 4);

  return (
    <Card className="p-6">

      <SectionHeading
        icon={CalendarClock}
        title="Upcoming Follow-ups"
        subtitle="Don't let these slip"
        to="/tasks"
      />

      {upcoming.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-soft">
          You're all caught up 🎉
        </p>
      ) : (
        <ul className="mt-5 space-y-4">

          {upcoming.map((task) => {
            const dueStatus = getDueStatus(
              task.dueDate
            );

            const overdue = dueStatus === "Overdue";
            const today = dueStatus === "Today";

            return (
              <li
                key={task._id}
                className="flex items-start gap-2"
              >

                <span
                  className={cn(
                    "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                    overdue
                      ? "bg-rose-50 text-rose-600"
                      : today
                        ? "bg-amber-50 text-amber-600"
                        : "bg-brand-50 text-brand-600"
                  )}
                >
                  {overdue ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                </span>

                <div className="min-w-0 flex-1">

                  <p
                    title={task.title}
                    className="truncate text-sm font-medium text-ink"
                  >
                    {task.title}
                  </p>

                  <p
                    className={cn(
                      "mt-1 text-xs",
                      overdue
                        ? "text-rose-600"
                        : today
                          ? "text-amber-600"
                          : "text-ink-soft"
                    )}
                  >
                    {dueStatus}

                    {task.dueDate &&
                      ` · ${indianDate(task.dueDate)}`}
                  </p>

                  {task.relatedLead?.name && (
                    <p className="mt-1 truncate text-xs text-ink-soft">
                      {task.relatedLead.name}
                    </p>
                  )}

                </div>

                <Badge
                  className={
                    PRIORITY_STYLES[task.priority]
                  }
                >
                  {task.priority}
                </Badge>

              </li>
            );
          })}

        </ul>
      )}
    </Card>
  );
}

// Top open deals
function TopDeals({ leads }) {
  const deals = leads
    .filter((lead) =>
      ["New", "Qualified", "Proposal"]
        .includes(lead.status)
    )
    .sort(
      (a, b) => (b.value || 0) - (a.value || 0)
    )
    .slice(0, 5);

  return (
    <Card className="p-6">

      <SectionHeading
        icon={Trophy}
        title="Top Open Deals"
        subtitle="Biggest active opportunities"
        to="/leads"
      />

      {deals.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-soft">
          No open deals yet.
        </p>
      ) : (
        <div className="mt-5 space-y-4">

          {deals.map((lead, index) => {
            const style =
              STAGE_STYLES[lead.status] ||
              STAGE_STYLES.New;

            return (
              <div
                key={lead._id}
                className="flex items-center gap-3"
              >

                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-semibold text-ink-soft">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-medium text-ink">
                    {lead.name}
                  </p>

                  <p className="truncate text-xs text-ink-soft">
                    {lead.company || "—"}
                  </p>

                </div>

                <div className="text-right">

                  <p
                    title={exactCurrency(lead.value)}
                    className="text-sm font-semibold text-ink"
                  >
                    {currency(lead.value, {
                      compact: true,
                    })}
                  </p>

                  <span
                    className={cn(
                      "text-xs font-medium",
                      style.badge
                    )}
                  >
                    {lead.status}
                  </span>

                </div>
              </div>
            );
          })}

        </div>
      )}
    </Card>
  );
}

// Monthly and annual engagement chart
function EngagementChart({ trend }) {
  const max = Math.max(
    ...trend.map((item) => item.leads),
    1
  );

  return (
    <div className="h-72 w-full">

      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart
          data={trend}
          barCategoryGap="28%"
          margin={{
            top: 20,
            right: 10,
            left: -15,
            bottom: 5,
          }}
        >

          <CartesianGrid
            vertical={false}
            strokeDasharray="4 4"
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#64748b",
              fontSize: 12,
            }}
          />

          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#64748b",
              fontSize: 12,
            }}
          />

          <Tooltip
            cursor={{ fill: "#f0f9ff" }}
            formatter={(value) => [
              value,
              "New Leads",
            ]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
            }}
          />

          <Bar
            dataKey="leads"
            radius={[14, 14, 14, 14]}
            maxBarSize={42}
          >
            {trend.map((item, index) => (
              <Cell
                key={`${item.year}-${index}`}
                fill={
                  item.leads === max
                    ? "#0369a1"
                    : "#7dd3fc"
                }
              />
            ))}
          </Bar>

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

// Revenue trend chart
function BalanceChart({ trend }) {
  return (
    <div className="mt-3 h-36 w-full">

      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <AreaChart
          data={trend}
          margin={{
            top: 14,
            right: 5,
            left: 5,
            bottom: 0,
          }}
        >

          <defs>
            <linearGradient
              id="dashboardRevenue"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#0284c7"
                stopOpacity={0.35}
              />

              <stop
                offset="95%"
                stopColor="#0284c7"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="month"
            hide
          />

          <Tooltip
            formatter={(value) => [
              exactCurrency(value),
              "Won Revenue",
            ]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
            }}
          />

          <Area
            type="monotone"
            dataKey="won"
            stroke="#0284c7"
            strokeWidth={2.5}
            fill="url(#dashboardRevenue)"
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}

// Recent leads table
function ActivityTable({ leads }) {
  if (leads.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-ink-soft">
        No recent activity yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">

      <table className="w-full text-left text-sm">

        <thead>
          <tr className="text-xs uppercase tracking-wide text-ink-soft">
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Date</th>
            <th className="hidden pb-3 font-medium sm:table-cell">
              Time
            </th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 text-right font-medium">
              Value
            </th>
          </tr>
        </thead>

        <tbody>

          {leads.map((lead) => {
            const style =
              STAGE_STYLES[lead.status] ||
              STAGE_STYLES.New;

            return (
              <tr
                key={lead.id}
                className="border-t border-line transition hover:bg-surface-muted/50"
              >

                <td className="py-3.5 pr-3">

                  <div className="flex items-center gap-3">

                    <Avatar
                      name={lead.name}
                      size="sm"
                    />

                    <div>
                      <p className="font-medium text-ink">
                        {lead.name}
                      </p>

                      <p className="text-xs text-ink-soft">
                        {lead.company || "—"}
                      </p>
                    </div>

                  </div>
                </td>

                <td className="whitespace-nowrap py-3.5 pr-3 text-ink-soft">
                  {indianDate(lead.updatedAt)}
                </td>

                <td className="hidden whitespace-nowrap py-3.5 pr-3 text-ink-soft sm:table-cell">
                  {indianTime(lead.updatedAt)}
                </td>

                <td className="py-3.5 pr-3">

                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-ink">

                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        style.dot
                      )}
                    />

                    {lead.status}

                  </span>
                </td>

                <td className="whitespace-nowrap py-3.5 text-right font-semibold text-ink">
                  {exactCurrency(lead.value)}
                </td>

              </tr>
            );
          })}

        </tbody>
      </table>
    </div>
  );
}

// Top Contacts
function TopContactsCard({ contacts }) {
  const sorted = [...contacts].sort(
    (a, b) =>
      Number(Boolean(b.favorite)) -
      Number(Boolean(a.favorite))
  );

  const top = sorted.slice(0, 4);
  const overflow = Math.max(
    contacts.length - top.length,
    0
  );

  return (
    <Card className="p-6">

      <SectionHeading
        title="Top Contacts"
        subtitle={`${contacts.length} total contacts`}
        to="/contacts"
      />

      {contacts.length === 0 ? (
        <p className="mt-4 text-sm text-ink-soft">
          No contacts yet.
        </p>
      ) : (
        <div className="mt-5 flex items-center justify-between gap-2">

          <div className="flex -space-x-3">

            {top.map((contact) => (
              <Avatar
                key={contact._id}
                name={contact.name}
                src={contact.avatar}
                size="md"
                className="ring-2 ring-surface"
              />
            ))}

            {overflow > 0 && (
              <div className="brand-gradient flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white ring-2 ring-surface">
                +{overflow}
              </div>
            )}

          </div>

          <Link
            to="/contacts"
            className="whitespace-nowrap text-sm font-medium text-brand-700 hover:underline"
          >
            View all
          </Link>

        </div>
      )}

    </Card>
  );
}

// Dashboard loading state
function DashboardSkeleton() {
  return (
    <div className="space-y-6">

      <Skeleton className="h-12 w-64 rounded-2xl" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">

        <div className="space-y-5 lg:col-span-3">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>

        <div className="space-y-5 lg:col-span-6">
          <Skeleton className="h-80 rounded-2xl" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>

        <div className="space-y-5 lg:col-span-3">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-52 rounded-2xl" />
        </div>

      </div>
    </div>
  );
}