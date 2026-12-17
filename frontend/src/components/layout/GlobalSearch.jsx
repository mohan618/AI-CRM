import { useState, useEffect, useRef } from "react";

import {
    Search,
    X,
    Users,
    Contact,
    FileText,
    CalendarCheck,
    ArrowUpRight,
    LoaderCircle,
    SearchX,
    Pencil,
    Trash2,
    Pin,
    Building2,
    CalendarDays,
    Clock,
    AlertTriangle,
    CheckCircle2,
} from "lucide-react";

import { toast } from "sonner";

import api from "../../lib/api";

import {
    leadsApi,
    contactsApi,
    notesApi,
    tasksApi,
} from "../../lib/services";

import { shortDate } from "../../lib/format";

import { LeadDrawer } from "../leads/LeadDrawer";

import {
    LeadFormDialog,
} from "../leads/LeadFormDialog";

import {
    ContactDrawer,
    ContactFormDialog,
} from "../../pages/Contacts";

import {
    NoteFormDialog,
} from "../../pages/Notes";

import {
    TaskFormDialog,
} from "../../pages/Tasks";

import {
    ConfirmDialog,
} from "../common/ConfirmDialog";

import {
    Drawer,
    Button,
    Badge,
} from "../ui";

// ==========================================
// SEARCH CATEGORIES
// ==========================================

const GROUPS = [
    {
        key: "leads",
        label: "Leads",
        icon: Users,
    },
    {
        key: "contacts",
        label: "Contacts",
        icon: Contact,
    },
    {
        key: "notes",
        label: "Notes",
        icon: FileText,
    },
    {
        key: "tasks",
        label: "Follow-ups",
        icon: CalendarCheck,
    },
];

// ==========================================
// RESULT TITLE
// ==========================================

function getTitle(type, item) {
    if (type === "notes") {
        return item.content || "Untitled note";
    }

    if (type === "tasks") {
        return item.title || "Untitled task";
    }

    return item.name || "Unnamed";
}

// ==========================================
// RESULT DESCRIPTION
// ==========================================

function getDescription(type, item) {
    if (type === "leads") {
        return [
            item.company,
            item.status,
            item.priority,
        ]
            .filter(Boolean)
            .join(" • ");
    }

    if (type === "contacts") {
        return [
            item.company,
            item.email || item.phone,
        ]
            .filter(Boolean)
            .join(" • ");
    }

    if (type === "notes") {
        return item.pinned ? "Pinned note" : "Note";
    }

    if (type === "tasks") {
        return [
            item.status,
            item.priority,
            item.dueDate
                ? shortDate(item.dueDate)
                : null,
        ]
            .filter(Boolean)
            .join(" • ");
    }

    return "";
}

// ==========================================
// TASK DATE STATUS
// ==========================================

function getTaskDateStatus(task) {
    if (task.status === "Completed") {
        return {
            label: "Completed",
            color: "bg-emerald-50 text-emerald-700",
            icon: CheckCircle2,
        };
    }

    if (!task.dueDate) {
        return {
            label: "No due date",
            color: "bg-slate-100 text-slate-600",
            icon: CalendarDays,
        };
    }

    const dueDate = new Date(task.dueDate);

    if (Number.isNaN(dueDate.getTime())) {
        return {
            label: "Invalid date",
            color: "bg-slate-100 text-slate-600",
            icon: CalendarDays,
        };
    }

    const formatter = new Intl.DateTimeFormat(
        "en-CA",
        {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }
    );

    function dateKey(date) {
        const parts = formatter.formatToParts(date);

        const values = Object.fromEntries(
            parts.map((part) => [
                part.type,
                part.value,
            ])
        );

        return `${values.year}-${values.month}-${values.day}`;
    }

    const today = dateKey(new Date());
    const due = dateKey(dueDate);

    if (due < today) {
        return {
            label: "Overdue",
            color: "bg-rose-50 text-rose-700",
            icon: AlertTriangle,
        };
    }

    if (due === today) {
        return {
            label: "Due today",
            color: "bg-amber-50 text-amber-700",
            icon: Clock,
        };
    }

    return {
        label: "Upcoming",
        color: "bg-brand-50 text-brand-700",
        icon: CalendarDays,
    };
}

// ==========================================
// LINKED RECORD
// ==========================================

function LinkedRecord({ record, label }) {
    if (!record) return null;

    return (
        <div className="mt-5 rounded-2xl bg-surface-muted p-4">

            <div className="flex items-center gap-2">

                <Users className="h-4 w-4 text-brand-600" />

                <p className="text-sm font-semibold text-ink">
                    {label}
                </p>

            </div>

            <p className="mt-2 text-sm text-ink">
                {record?.name || label}
            </p>

            {record?.company && (
                <div className="mt-1 flex items-center gap-2 text-sm text-ink-soft">

                    <Building2 className="h-4 w-4" />

                    {record.company}

                </div>
            )}

        </div>
    );
}

// ==========================================
// COMMON EDIT AND DELETE BUTTONS
// ==========================================

function RecordActions({ onEdit, onDelete }) {
    return (
        <div className="mt-6 grid grid-cols-2 gap-3">

            <Button
                variant="secondary"
                onClick={onEdit}
            >
                <Pencil className="h-4 w-4" />
                Edit
            </Button>

            <Button
                variant="danger"
                onClick={onDelete}
            >
                <Trash2 className="h-4 w-4" />
                Delete
            </Button>

        </div>
    );
}

// ==========================================
// NOTE DETAILS DRAWER
// ==========================================

function NoteDetailsDrawer({
    open,
    note,
    onClose,
    onEdit,
    onDelete,
}) {
    if (!note) return null;

    return (
        <Drawer
            open={open}
            onClose={onClose}
            title="Note details"
        >
            <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">

                    <FileText className="h-6 w-6 text-brand-600" />

                </div>

                <div>

                    <h2 className="text-xl font-bold text-ink">
                        Note
                    </h2>

                    <p className="text-sm text-ink-soft">
                        AI-CRM Notes
                    </p>

                </div>

            </div>

            {/* Note Status */}

            <div className="mt-5 flex flex-wrap gap-2">

                {note.pinned ? (
                    <Badge className="bg-brand-50 text-brand-700">
                        <Pin className="mr-1 h-3 w-3" />
                        Pinned
                    </Badge>
                ) : (
                    <Badge>Unpinned</Badge>
                )}

                <Badge>
                    {note.lead || note.contact
                        ? "Linked"
                        : "Unlinked"}
                </Badge>

            </div>

            {/* Note Content */}

            <div className="mt-5 rounded-2xl border border-line bg-surface p-5">

                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    Note content
                </p>

                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-ink">
                    {note.content}
                </p>

            </div>

            <LinkedRecord
                record={note.lead}
                label="Linked lead"
            />

            <LinkedRecord
                record={note.contact}
                label="Linked contact"
            />

            {/* Note Dates */}

            <div className="mt-5 space-y-3">

                {note.createdAt && (
                    <div className="flex items-center gap-2 text-sm text-ink-soft">

                        <CalendarDays className="h-4 w-4" />

                        Created {shortDate(note.createdAt)}

                    </div>
                )}

                {note.updatedAt && (
                    <div className="flex items-center gap-2 text-sm text-ink-soft">

                        <CalendarDays className="h-4 w-4" />

                        Updated {shortDate(note.updatedAt)}

                    </div>
                )}

            </div>

            <RecordActions
                onEdit={onEdit}
                onDelete={onDelete}
            />

        </Drawer>
    );
}

// ==========================================
// TASK DETAILS DRAWER
// ==========================================

function TaskDetailsDrawer({
    open,
    task,
    onClose,
    onEdit,
    onDelete,
}) {
    if (!task) return null;

    const dateStatus = getTaskDateStatus(task);

    const DateIcon = dateStatus.icon;

    const priorityColor =
        task.priority === "High"
            ? "bg-rose-50 text-rose-700"
            : task.priority === "Medium"
                ? "bg-amber-50 text-amber-700"
                : "bg-slate-100 text-slate-700";

    const statusColor =
        task.status === "Completed"
            ? "bg-emerald-50 text-emerald-700"
            : task.status === "In Progress"
                ? "bg-brand-50 text-brand-700"
                : "bg-amber-50 text-amber-700";

    return (
        <Drawer
            open={open}
            onClose={onClose}
            title="Task details"
        >
            {/* Task Header */}

            <div className="flex items-start gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50">

                    <CalendarCheck className="h-6 w-6 text-brand-600" />

                </div>

                <div className="min-w-0">

                    <h2 className="break-words text-xl font-bold text-ink">
                        {task.title}
                    </h2>

                    <p className="mt-1 text-sm text-ink-soft">
                        AI-CRM Follow-up
                    </p>

                </div>

            </div>

            {/* Status and Priority */}

            <div className="mt-5 flex flex-wrap gap-2">

                <Badge className={statusColor}>
                    {task.status}
                </Badge>

                <Badge className={priorityColor}>
                    {task.priority} priority
                </Badge>

                {task.status !== "Completed" && (
                    <Badge className={dateStatus.color}>
                        {dateStatus.label}
                    </Badge>
                )}

            </div>

            {/* Task Description */}

            <div className="mt-5 rounded-2xl border border-line bg-surface p-5">

                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    Description
                </p>

                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-ink">
                    {task.description ||
                        "No description added."}
                </p>

            </div>

            {/* Due Date */}

            <div className="mt-5 rounded-2xl bg-surface-muted p-4">

                <div className="flex items-center gap-2">

                    <DateIcon className="h-5 w-5 text-brand-600" />

                    <p className="text-sm font-semibold text-ink">
                        Due date
                    </p>

                </div>

                <p className="mt-2 text-lg font-semibold text-ink">
                    {task.dueDate
                        ? shortDate(task.dueDate)
                        : "No due date"}
                </p>

                <div className="mt-2">

                    <Badge className={dateStatus.color}>
                        {dateStatus.label}
                    </Badge>

                </div>

            </div>

            {/* Linked Lead */}

            <LinkedRecord
                record={task.relatedLead}
                label="Linked lead"
            />

            {/* Linked Contact */}

            <LinkedRecord
                record={task.relatedContact}
                label="Linked contact"
            />

            {/* Task Dates */}

            <div className="mt-5 space-y-3">

                {task.createdAt && (
                    <div className="flex items-center gap-2 text-sm text-ink-soft">

                        <CalendarDays className="h-4 w-4" />

                        Created {shortDate(task.createdAt)}

                    </div>
                )}

                {task.updatedAt && (
                    <div className="flex items-center gap-2 text-sm text-ink-soft">

                        <CalendarDays className="h-4 w-4" />

                        Updated {shortDate(task.updatedAt)}

                    </div>
                )}

                {task.completedAt && (
                    <div className="flex items-center gap-2 text-sm text-emerald-600">

                        <CheckCircle2 className="h-4 w-4" />

                        Completed {shortDate(task.completedAt)}

                    </div>
                )}

            </div>

            {/* Task Actions */}

            <RecordActions
                onEdit={onEdit}
                onDelete={onDelete}
            />

        </Drawer>
    );
}

// ==========================================
// GLOBAL SEARCH COMPONENT
// ==========================================

export function GlobalSearch({ open, onClose }) {
    const dialogRef = useRef(null);
    const inputRef = useRef(null);
    const requestRef = useRef(null);

    const [query, setQuery] = useState("");

    const [results, setResults] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [opening, setOpening] =
        useState(false);

    const [refreshKey, setRefreshKey] =
        useState(0);

    const [selected, setSelected] =
        useState(null);

    const [editing, setEditing] =
        useState(null);

    const [toDelete, setToDelete] =
        useState(null);

    const [deleting, setDeleting] =
        useState(false);

    const [leads, setLeads] =
        useState([]);

    const searchText = query.trim();

    const showSearch =
        open &&
        !selected &&
        !editing &&
        !toDelete;

    // ==========================================
    // SEARCH VISIBILITY
    // ==========================================

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (showSearch) {
            if (!dialog.open) {
                dialog.showModal();
            }

            inputRef.current?.focus();
        } else {
            if (dialog.open) {
                dialog.close();
            }
        }
    }, [showSearch]);

    // ==========================================
    // RESET SEARCH
    // ==========================================

    useEffect(() => {
        if (!open) {
            requestRef.current?.abort();

            setQuery("");
            setResults(null);
            setLoading(false);
            setError("");
            setOpening(false);

            setSelected(null);
            setEditing(null);
            setToDelete(null);
            setLeads([]);
        }
    }, [open]);

    useEffect(() => {
        return () => {
            requestRef.current?.abort();
        };
    }, []);

    // ==========================================
    // LIVE SEARCH
    // ==========================================

    useEffect(() => {
        if (!open || searchText.length < 2) {
            setResults(null);
            setLoading(false);
            setError("");
            return;
        }

        const controller = new AbortController();

        setLoading(true);
        setResults(null);
        setError("");

        const timer = setTimeout(async () => {
            try {
                const res = await api.get("/search", {
                    params: {
                        q: searchText,
                    },
                    signal: controller.signal,
                });

                if (!controller.signal.aborted) {
                    setResults(res.results || {});
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err.message || "Search failed"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [open, searchText, refreshKey]);

    // ==========================================
    // COUNT RESULTS
    // ==========================================

    const totalResults = results
        ? GROUPS.reduce(
            (total, group) =>
                total +
                (results[group.key]?.length || 0),
            0
        )
        : 0;

    // ==========================================
    // OPEN SELECTED RECORD
    // ==========================================

    const handleSelect = async (group, item) => {
        if (opening) return;

        requestRef.current?.abort();

        const controller = new AbortController();

        requestRef.current = controller;

        setOpening(true);

        try {
            let record = null;

            const id = encodeURIComponent(item._id);

            // Lead Details

            if (group.key === "leads") {
                const res = await api.get(
                    `/leads/${id}`,
                    {
                        signal: controller.signal,
                    }
                );

                record = res.lead;
            }

            // Contact Details

            if (group.key === "contacts") {
                const res = await api.get(
                    `/contacts/${id}`,
                    {
                        signal: controller.signal,
                    }
                );

                record = res.contact;
            }

            // Note Details

            if (group.key === "notes") {
                const res = await api.get("/notes", {
                    signal: controller.signal,
                });

                record = (res.notes || []).find(
                    (note) => note._id === item._id
                );
            }

            // Task Details

            if (group.key === "tasks") {
                const res = await api.get(
                    `/tasks/${id}`,
                    {
                        signal: controller.signal,
                    }
                );

                record = res.task;
            }

            if (controller.signal.aborted) return;

            if (!record) {
                throw new Error("Record not found");
            }

            dialogRef.current?.close();

            setSelected({
                type: group.key,
                data: record,
            });
        } catch (err) {
            if (!controller.signal.aborted) {
                toast.error(
                    err.message || "Could not open details"
                );
            }
        } finally {
            if (!controller.signal.aborted) {
                setOpening(false);
            }
        }
    };

    // ==========================================
    // CLOSE DETAILS
    // ==========================================

    const closeDetails = () => {
        requestRef.current?.abort();

        setOpening(false);
        setSelected(null);
    };

    // ==========================================
    // EDIT RECORD
    // ==========================================

    const handleEdit = async () => {
        if (!selected || opening) return;

        // Notes and Tasks need lead options

        if (
            selected.type === "notes" ||
            selected.type === "tasks"
        ) {
            requestRef.current?.abort();

            const controller = new AbortController();

            requestRef.current = controller;

            setOpening(true);

            try {
                const res = await api.get("/leads", {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const availableLeads = res.leads || [];

                setLeads(availableLeads);

                const record = selected.data;

                const field =
                    selected.type === "notes"
                        ? "lead"
                        : "relatedLead";

                const linkedLead = record[field];

                const normalizedLead =
                    typeof linkedLead === "string"
                        ? availableLeads.find(
                            (lead) =>
                                lead._id === linkedLead
                        ) || { _id: linkedLead }
                        : linkedLead;

                setEditing({
                    type: selected.type,
                    data: {
                        ...record,
                        [field]: normalizedLead,
                    },
                });

                setSelected(null);
            } catch (err) {
                if (!controller.signal.aborted) {
                    toast.error(
                        err.message || "Could not load leads"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setOpening(false);
                }
            }

            return;
        }

        // Leads and Contacts

        setEditing(selected);
        setSelected(null);
    };

    const cancelEdit = () => {
        setEditing(null);
    };

    // ==========================================
    // SAVE RECORD
    // ==========================================

    const handleSaved = () => {
        setEditing(null);
        setSelected(null);

        setRefreshKey((prev) => prev + 1);
    };

    // ==========================================
    // DELETE RECORD
    // ==========================================

    const handleDelete = () => {
        if (!selected || opening) return;

        setToDelete(selected);
        setSelected(null);
    };

    const cancelDelete = () => {
        if (deleting) return;

        setSelected(toDelete);
        setToDelete(null);
    };

    const confirmDelete = async () => {
        if (!toDelete || deleting) return;

        setDeleting(true);

        try {
            const id = toDelete.data._id;

            if (toDelete.type === "leads") {
                await leadsApi.remove(id);

                toast.success(
                    "Lead deleted successfully"
                );
            }

            if (toDelete.type === "contacts") {
                await contactsApi.remove(id);

                toast.success(
                    "Contact deleted successfully"
                );
            }

            if (toDelete.type === "notes") {
                await notesApi.remove(id);

                toast.success(
                    "Note deleted successfully"
                );
            }

            if (toDelete.type === "tasks") {
                await tasksApi.remove(id);

                toast.success(
                    "Task deleted successfully"
                );
            }

            setToDelete(null);
            setSelected(null);

            setRefreshKey((prev) => prev + 1);
        } catch (err) {
            toast.error(
                err.message || "Could not delete record"
            );
        } finally {
            setDeleting(false);
        }
    };

    // ==========================================
    // CLOSE GLOBAL SEARCH
    // ==========================================

    const closeSearch = () => {
        requestRef.current?.abort();

        setOpening(false);

        onClose();
    };

    // ==========================================
    // DELETE CONFIRMATION
    // ==========================================

    const deleteTitles = {
        leads: "Delete this lead?",
        contacts: "Delete this contact?",
        notes: "Delete this note?",
        tasks: "Delete this task?",
    };

    const deleteTitle =
        deleteTitles[toDelete?.type] ||
        "Delete this record?";

    const deleteDescription =
        toDelete?.type === "notes"
            ? "This note will be permanently removed."
            : `"${toDelete?.data?.name ||
            toDelete?.data?.title ||
            ""}" will be permanently removed.`;

    // ==========================================
    // SEARCH UI
    // ==========================================

    return (
        <>
            <dialog
                ref={dialogRef}
                aria-label="Global search"
                onCancel={(event) => {
                    event.preventDefault();
                    closeSearch();
                }}
                onClick={(event) => {
                    if (
                        event.target === dialogRef.current
                    ) {
                        closeSearch();
                    }
                }}
                className="
          fixed inset-0 m-auto
          w-[92vw] max-w-2xl
          overflow-hidden rounded-3xl
          border border-line
          bg-surface p-0 text-ink
          shadow-2xl
          backdrop:bg-black/40
          backdrop:backdrop-blur-sm
        "
            >
                <div className="flex max-h-[80vh] flex-col">

                    {/* Search Header */}

                    <div className="flex items-center gap-3 border-b border-line px-5 py-4">

                        <Search className="h-5 w-5 shrink-0 text-brand-600" />

                        <input
                            ref={inputRef}
                            value={query}
                            maxLength={100}
                            disabled={opening}
                            onChange={(event) =>
                                setQuery(event.target.value)
                            }
                            placeholder="Search leads, contacts, notes, tasks..."
                            aria-label="Search AI-CRM"
                            className="
                min-w-0 flex-1
                bg-transparent text-base
                text-ink outline-none
                placeholder:text-ink-soft
              "
                        />

                        {query && (
                            <button
                                type="button"
                                disabled={opening}
                                onClick={() => {
                                    setQuery("");
                                    inputRef.current?.focus();
                                }}
                                className="text-xs font-medium text-brand-600 hover:text-brand-800"
                            >
                                Clear
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={closeSearch}
                            aria-label="Close search"
                            title="Close search (Esc)"
                            className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-full bg-surface-muted
                text-ink-soft transition
                hover:bg-rose-100
                hover:text-rose-600
              "
                        >
                            <X className="h-5 w-5" />
                        </button>

                    </div>

                    {/* Search Content */}

                    <div className="min-h-[280px] overflow-y-auto p-4">

                        {/* Initial Search Screen */}

                        {searchText.length < 2 && (
                            <div className="flex flex-col items-center justify-center py-12 text-center">

                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">

                                    <Search className="h-8 w-8 text-brand-600" />

                                </div>

                                <h2 className="text-lg font-semibold text-ink">
                                    Search your AI-CRM
                                </h2>

                                <p className="mt-2 text-sm text-ink-soft">
                                    Find leads, contacts, notes and follow-ups.
                                </p>

                                <p className="mt-1 text-xs text-ink-soft">
                                    Enter at least 2 characters to search.
                                </p>

                                <div className="mt-6 flex flex-wrap justify-center gap-3">

                                    {GROUPS.map((group) => {
                                        const Icon = group.icon;

                                        return (
                                            <div
                                                key={group.key}
                                                className="
                          flex items-center gap-1.5
                          rounded-full bg-surface-muted
                          px-3 py-1.5
                          text-xs text-ink-soft
                        "
                                            >
                                                <Icon className="h-4 w-4" />

                                                {group.label}

                                            </div>
                                        );
                                    })}

                                </div>

                            </div>
                        )}

                        {/* Loading */}

                        {(loading || opening) && (
                            <div className="flex flex-col items-center justify-center gap-3 py-16">

                                <LoaderCircle className="h-7 w-7 animate-spin text-brand-600" />

                                <p className="text-sm text-ink-soft">
                                    {opening
                                        ? "Opening details..."
                                        : "Searching..."}
                                </p>

                            </div>
                        )}

                        {/* Error */}

                        {!loading && error && (
                            <div className="py-12 text-center">

                                <p className="text-sm text-rose-600">
                                    {error}
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setRefreshKey(
                                            (prev) => prev + 1
                                        )
                                    }
                                    className="mt-3 text-sm font-medium text-brand-600"
                                >
                                    Try again
                                </button>

                            </div>
                        )}

                        {/* Empty Results */}

                        {!loading &&
                            !opening &&
                            !error &&
                            searchText.length >= 2 &&
                            results &&
                            totalResults === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">

                                    <SearchX className="mb-4 h-10 w-10 text-ink-soft" />

                                    <h3 className="font-semibold text-ink">
                                        No results found
                                    </h3>

                                    <p className="mt-2 text-sm text-ink-soft">
                                        Try another name or keyword.
                                    </p>

                                </div>
                            )}

                        {/* Search Results */}

                        {!loading &&
                            !opening &&
                            !error &&
                            results &&
                            totalResults > 0 && (
                                <div className="space-y-4">

                                    {GROUPS.map((group) => {
                                        const items =
                                            results[group.key] || [];

                                        if (items.length === 0) {
                                            return null;
                                        }

                                        const Icon = group.icon;

                                        return (
                                            <div key={group.key}>

                                                <div className="mb-2 flex items-center gap-2 px-3">

                                                    <Icon className="h-4 w-4 text-brand-600" />

                                                    <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                                                        {group.label}
                                                    </h3>

                                                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700">
                                                        {items.length}
                                                    </span>

                                                </div>

                                                {items.map((item) => (
                                                    <button
                                                        key={item._id}
                                                        type="button"
                                                        onClick={() =>
                                                            handleSelect(
                                                                group,
                                                                item
                                                            )
                                                        }
                                                        className="
                              group flex w-full
                              items-center gap-3
                              rounded-2xl p-3
                              text-left transition
                              hover:bg-surface-muted
                            "
                                                    >

                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50">

                                                            <Icon className="h-5 w-5 text-brand-600" />

                                                        </div>

                                                        <div className="min-w-0 flex-1">

                                                            <p className="truncate text-sm font-semibold text-ink">
                                                                {getTitle(
                                                                    group.key,
                                                                    item
                                                                )}
                                                            </p>

                                                            <p className="mt-1 truncate text-xs text-ink-soft">
                                                                {getDescription(
                                                                    group.key,
                                                                    item
                                                                )}
                                                            </p>

                                                        </div>

                                                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft transition group-hover:text-brand-600" />

                                                    </button>
                                                ))}

                                            </div>
                                        );
                                    })}

                                </div>
                            )}

                    </div>

                    {/* Footer */}

                    <div className="flex items-center justify-between border-t border-line px-5 py-3 text-xs text-ink-soft">

                        <span>
                            {results && totalResults > 0
                                ? `${totalResults} results found`
                                : "AI-CRM Global Search"}
                        </span>

                        <div className="flex items-center gap-2">

                            <kbd className="rounded-lg bg-surface-muted px-2 py-1">
                                Ctrl + K
                            </kbd>

                            <span>Search</span>

                        </div>

                    </div>

                </div>

            </dialog>

            {/* ===================================== */}
            {/* LEAD DETAILS */}
            {/* ===================================== */}

            {selected?.type === "leads" && (
                <LeadDrawer
                    open={true}
                    lead={selected.data}
                    onClose={closeDetails}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {/* CONTACT DETAILS */}

            {selected?.type === "contacts" && (
                <ContactDrawer
                    open={true}
                    contact={selected.data}
                    onClose={closeDetails}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {/* NOTE DETAILS */}

            {selected?.type === "notes" && (
                <NoteDetailsDrawer
                    open={true}
                    note={selected.data}
                    onClose={closeDetails}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {/* TASK DETAILS */}

            {selected?.type === "tasks" && (
                <TaskDetailsDrawer
                    open={true}
                    task={selected.data}
                    onClose={closeDetails}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {/* LEAD EDIT FORM */}

            {editing?.type === "leads" && (
                <LeadFormDialog
                    open={true}
                    lead={editing.data}
                    onClose={cancelEdit}
                    onSaved={handleSaved}
                />
            )}

            {/* CONTACT EDIT FORM */}

            {editing?.type === "contacts" && (
                <ContactFormDialog
                    open={true}
                    contact={editing.data}
                    onClose={cancelEdit}
                    onSaved={handleSaved}
                />
            )}

            {/* NOTE EDIT FORM */}

            {editing?.type === "notes" && (
                <NoteFormDialog
                    open={true}
                    note={editing.data}
                    leads={leads}
                    onClose={cancelEdit}
                    onSaved={handleSaved}
                />
            )}

            {/* TASK EDIT FORM */}

            {editing?.type === "tasks" && (
                <TaskFormDialog
                    open={true}
                    task={editing.data}
                    leads={leads}
                    onClose={cancelEdit}
                    onSaved={handleSaved}
                />
            )}

            {/* DELETE CONFIRMATION */}

            <ConfirmDialog
                open={Boolean(toDelete)}
                onClose={cancelDelete}
                onConfirm={confirmDelete}
                loading={deleting}
                title={deleteTitle}
                description={deleteDescription}
            />
        </>
    );
}

export default GlobalSearch;