import {
    useState,
    useEffect,
    useCallback,
    useMemo,
} from "react";

import {
    Bell,
    BellOff,
    Check,
    CheckCheck,
    Clock,
    CalendarDays,
    AlertTriangle,
    RefreshCw,
    ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { Drawer, IconButton } from "../ui";

import { useAuth } from "../../context/AuthContext";

import api from "../../lib/api";

import { cn } from "../../lib/utils";

// ==========================================
// INDIAN DATE HANDLING
// ==========================================

const indianDateFormatter = new Intl.DateTimeFormat(
    "en-CA",
    {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }
);

function getDateKey(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    const parts =
        indianDateFormatter.formatToParts(date);

    const values = Object.fromEntries(
        parts.map((part) => [
            part.type,
            part.value,
        ])
    );

    return `${values.year}-${values.month}-${values.day}`;
}

function formatDate(value) {
    return new Date(value).toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Kolkata",
        }
    );
}

// ==========================================
// NOTIFICATION CATEGORIES
// ==========================================

const CATEGORIES = {
    overdue: {
        title: "Overdue",
        icon: AlertTriangle,
        iconStyle: "bg-rose-50 text-rose-600",
        textStyle: "text-rose-600",
    },

    today: {
        title: "Due today",
        icon: Clock,
        iconStyle: "bg-amber-50 text-amber-600",
        textStyle: "text-amber-600",
    },

    upcoming: {
        title: "Upcoming",
        icon: CalendarDays,
        iconStyle: "bg-brand-50 text-brand-600",
        textStyle: "text-brand-600",
    },
};

// ==========================================
// BUILD NOTIFICATIONS FROM TASKS
// ==========================================

function buildNotifications(tasks, today) {
    const nextWeek = new Date(
        `${today}T00:00:00+05:30`
    );

    nextWeek.setUTCDate(
        nextWeek.getUTCDate() + 7
    );

    const upcomingLimit = getDateKey(nextWeek);

    const notifications = [];

    for (const task of tasks) {
        // Ignore completed tasks

        if (task.status === "Completed") {
            continue;
        }

        // Ignore tasks without a due date

        if (!task.dueDate) {
            continue;
        }

        const dueDate = getDateKey(task.dueDate);

        if (!dueDate) {
            continue;
        }

        let category = "";

        if (dueDate < today) {
            category = "overdue";
        } else if (dueDate === today) {
            category = "today";
        } else if (dueDate <= upcomingLimit) {
            category = "upcoming";
        } else {
            continue;
        }

        notifications.push({
            id: `${task._id}-${category}-${dueDate}`,
            taskId: task._id,
            title: task.title,
            description: task.description || "",
            priority: task.priority,
            status: task.status,
            dueDate: task.dueDate,
            category,
            lead: task.relatedLead?.name || "",
        });
    }

    // Sort by earliest due date

    notifications.sort(
        (a, b) =>
            new Date(a.dueDate).getTime() -
            new Date(b.dueDate).getTime()
    );

    return notifications;
}

// ==========================================
// READ NOTIFICATIONS STORAGE
// ==========================================

function getReadNotifications(storageKey) {
    try {
        const saved =
            localStorage.getItem(storageKey);

        const parsed = saved
            ? JSON.parse(saved)
            : [];

        return Array.isArray(parsed)
            ? parsed.filter(
                (value) => typeof value === "string"
            )
            : [];
    } catch {
        return [];
    }
}

// ==========================================
// NOTIFICATION BELL
// ==========================================

export function NotificationBell() {
    const { user } = useAuth();

    const userId = user?.id || user?._id;

    if (!userId) {
        return null;
    }

    return (
        <NotificationContent
            key={userId}
            userId={userId}
        />
    );
}

// ==========================================
// NOTIFICATION CONTENT
// ==========================================

function NotificationContent({ userId }) {
    const navigate = useNavigate();

    const storageKey =
        `ai_crm_notifications_${userId}`;

    const [open, setOpen] = useState(false);

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [today, setToday] = useState(
        () => getDateKey(new Date())
    );

    const [readIds, setReadIds] = useState(
        () => getReadNotifications(storageKey)
    );

    const [refreshKey, setRefreshKey] =
        useState(0);

    // ==========================================
    // REFRESH NOTIFICATIONS
    // ==========================================

    const refresh = useCallback(() => {
        setRefreshKey((prev) => prev + 1);
    }, []);

    // ==========================================
    // FETCH USER TASKS
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchTasks = async () => {
            try {
                setLoading(true);

                const res = await api.get("/tasks", {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) {
                    return;
                }

                setTasks(
                    Array.isArray(res.tasks)
                        ? res.tasks
                        : []
                );

                setToday(getDateKey(new Date()));

                setError("");
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err.message ||
                        "Could not load notifications"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchTasks();

        return () => {
            controller.abort();
        };
    }, [refreshKey, userId]);

    // ==========================================
    // AUTO REFRESH EVERY 60 SECONDS
    // ==========================================

    useEffect(() => {
        const timer = setInterval(() => {
            if (
                document.visibilityState === "visible"
            ) {
                refresh();
            }
        }, 60000);

        const handleVisibility = () => {
            if (
                document.visibilityState === "visible"
            ) {
                refresh();
            }
        };

        document.addEventListener(
            "visibilitychange",
            handleVisibility
        );

        return () => {
            clearInterval(timer);

            document.removeEventListener(
                "visibilitychange",
                handleVisibility
            );
        };
    }, [refresh]);

    // ==========================================
    // SAVE READ STATUS
    // ==========================================

    useEffect(() => {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(readIds)
            );
        } catch {
            // Continue with in-memory read status
        }
    }, [readIds, storageKey]);

    // ==========================================
    // GENERATE NOTIFICATIONS
    // ==========================================

    const notifications = useMemo(() => {
        return buildNotifications(tasks, today);
    }, [tasks, today]);

    const readSet = useMemo(
        () => new Set(readIds),
        [readIds]
    );

    // ==========================================
    // UNREAD COUNT
    // ==========================================

    const unreadCount = notifications.filter(
        (item) => !readSet.has(item.id)
    ).length;

    // ==========================================
    // MARK SINGLE NOTIFICATION AS READ
    // ==========================================

    const markAsRead = (id) => {
        setReadIds((prev) => {
            if (prev.includes(id)) {
                return prev;
            }

            return [...prev, id].slice(-2000);
        });
    };

    // ==========================================
    // MARK ALL AS READ
    // ==========================================

    const markAllAsRead = () => {
        setReadIds((prev) => [
            ...new Set([
                ...prev,
                ...notifications.map(
                    (item) => item.id
                ),
            ]),
        ]);
    };

    // ==========================================
    // OPEN NOTIFICATIONS
    // ==========================================

    const openNotifications = () => {
        setOpen(true);
        refresh();
    };

    // ==========================================
    // OPEN FOLLOW-UPS PAGE
    // ==========================================

    const openFollowUps = () => {
        setOpen(false);
        navigate("/tasks");
    };

    return (
        <>
            {/* Notification Bell */}

            <IconButton
                aria-label={`Notifications, ${unreadCount} unread`}
                title="Notifications"
                className="relative"
                onClick={openNotifications}
            >
                <Bell className="h-[18px] w-[18px]" />

                {unreadCount > 0 && (
                    <span
                        className="
              absolute -right-1 -top-1
              flex h-5 min-w-5
              items-center justify-center
              rounded-full bg-rose-500
              px-1 text-[10px]
              font-bold text-white
              ring-2 ring-surface
            "
                    >
                        {unreadCount > 99
                            ? "99+"
                            : unreadCount}
                    </span>
                )}

            </IconButton>

            {/* Notification Drawer */}

            <Drawer
                open={open}
                onClose={() => setOpen(false)}
                title="Notifications"
            >
                {/* Header */}

                <div className="mb-5 flex items-center justify-between gap-3">

                    <div>

                        <h3 className="text-lg font-bold text-ink">
                            Follow-up reminders
                        </h3>

                        <p className="mt-1 text-sm text-ink-soft">
                            {unreadCount} unread notifications
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={refresh}
                        disabled={loading}
                        title="Refresh notifications"
                        aria-label="Refresh notifications"
                        className="
              rounded-xl p-2
              text-ink-soft transition
              hover:bg-surface-muted
              disabled:opacity-50
            "
                    >
                        <RefreshCw
                            className={cn(
                                "h-5 w-5",
                                loading && "animate-spin"
                            )}
                        />
                    </button>

                </div>

                {/* Mark All Read */}

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={markAllAsRead}
                        className="
              mb-5 flex w-full
              items-center justify-center
              gap-2 rounded-xl
              bg-brand-50 px-4 py-3
              text-sm font-semibold
              text-brand-700 transition
              hover:bg-brand-100
            "
                    >
                        <CheckCheck className="h-4 w-4" />

                        Mark all as read

                    </button>
                )}

                {/* Loading */}

                {loading &&
                    notifications.length === 0 && (
                        <div className="flex flex-col items-center justify-center gap-3 py-12">

                            <RefreshCw className="h-7 w-7 animate-spin text-brand-600" />

                            <p className="text-sm text-ink-soft">
                                Loading notifications...
                            </p>

                        </div>
                    )}

                {/* Error */}

                {error && (
                    <div className="mb-5 rounded-2xl bg-rose-50 p-4">

                        <p className="text-sm text-rose-700">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={refresh}
                            className="mt-2 text-sm font-semibold text-rose-700"
                        >
                            Try again
                        </button>

                    </div>
                )}

                {/* Empty State */}

                {!loading &&
                    !error &&
                    notifications.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 text-center">

                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">

                                <BellOff className="h-8 w-8 text-brand-600" />

                            </div>

                            <h3 className="text-lg font-semibold text-ink">
                                You're all caught up!
                            </h3>

                            <p className="mt-2 text-sm text-ink-soft">
                                No pending reminders for the next
                                7 days.
                            </p>

                        </div>
                    )}

                {/* Notification Groups */}

                <div className="space-y-6">

                    {Object.entries(CATEGORIES).map(
                        ([key, category]) => {
                            const items =
                                notifications.filter(
                                    (item) =>
                                        item.category === key
                                );

                            if (items.length === 0) {
                                return null;
                            }

                            const Icon = category.icon;

                            return (
                                <div key={key}>

                                    {/* Group Heading */}

                                    <div className="mb-3 flex items-center gap-2">

                                        <Icon
                                            className={cn(
                                                "h-4 w-4",
                                                category.textStyle
                                            )}
                                        />

                                        <h4
                                            className={cn(
                                                "text-sm font-semibold",
                                                category.textStyle
                                            )}
                                        >
                                            {category.title}
                                        </h4>

                                        <span
                                            className={cn(
                                                "rounded-full px-2 py-0.5 text-xs font-semibold",
                                                category.iconStyle
                                            )}
                                        >
                                            {items.length}
                                        </span>

                                    </div>

                                    {/* Notification Items */}

                                    <div className="space-y-3">

                                        {items.map((item) => {
                                            const isRead =
                                                readSet.has(item.id);

                                            return (
                                                <div
                                                    key={item.id}
                                                    className={cn(
                                                        "rounded-2xl border p-4 transition",
                                                        isRead
                                                            ? "border-line bg-surface"
                                                            : "border-brand-100 bg-brand-50/50"
                                                    )}
                                                >

                                                    <div className="flex items-start gap-3">

                                                        <div
                                                            className={cn(
                                                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                                                                category.iconStyle
                                                            )}
                                                        >
                                                            <Icon className="h-5 w-5" />
                                                        </div>

                                                        <div className="min-w-0 flex-1">

                                                            <div className="flex items-start justify-between gap-2">

                                                                <h4 className="break-words text-sm font-semibold text-ink">
                                                                    {item.title}
                                                                </h4>

                                                                {!isRead && (
                                                                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                                                                )}

                                                            </div>

                                                            {item.description && (
                                                                <p className="mt-1 line-clamp-2 text-xs leading-5 text-ink-soft">
                                                                    {item.description}
                                                                </p>
                                                            )}

                                                            {item.lead && (
                                                                <p className="mt-2 text-xs font-medium text-ink">
                                                                    {item.lead}
                                                                </p>
                                                            )}

                                                            <div className="mt-3 flex flex-wrap items-center gap-2">

                                                                <span
                                                                    className={cn(
                                                                        "text-xs font-medium",
                                                                        category.textStyle
                                                                    )}
                                                                >
                                                                    {formatDate(
                                                                        item.dueDate
                                                                    )}
                                                                </span>

                                                                <span className="text-xs text-ink-soft">
                                                                    •
                                                                </span>

                                                                <span
                                                                    className={cn(
                                                                        "text-xs font-medium",
                                                                        item.priority === "High"
                                                                            ? "text-rose-600"
                                                                            : item.priority === "Medium"
                                                                                ? "text-amber-600"
                                                                                : "text-ink-soft"
                                                                    )}
                                                                >
                                                                    {item.priority} priority
                                                                </span>

                                                            </div>

                                                            {/* Read Button */}

                                                            {!isRead ? (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        markAsRead(item.id)
                                                                    }
                                                                    className="
                                    mt-3 flex items-center
                                    gap-1 text-xs
                                    font-semibold
                                    text-brand-600
                                    hover:text-brand-800
                                  "
                                                                >
                                                                    <Check className="h-3.5 w-3.5" />

                                                                    Mark as read

                                                                </button>
                                                            ) : (
                                                                <div className="mt-3 flex items-center gap-1 text-xs text-ink-soft">

                                                                    <CheckCheck className="h-3.5 w-3.5" />

                                                                    Read

                                                                </div>
                                                            )}

                                                        </div>

                                                    </div>

                                                </div>
                                            );
                                        })}

                                    </div>

                                </div>
                            );
                        }
                    )}

                </div>

                {/* Footer */}

                <div className="mt-6 border-t border-line pt-5">

                    <button
                        type="button"
                        onClick={openFollowUps}
                        className="
              flex w-full items-center
              justify-center gap-2
              rounded-xl bg-brand-600
              px-4 py-3 text-sm
              font-semibold text-white
              transition hover:bg-brand-700
            "
                    >
                        View all follow-ups

                        <ArrowRight className="h-4 w-4" />

                    </button>

                </div>

            </Drawer>
        </>
    );
}