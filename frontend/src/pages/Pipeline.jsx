import { useEffect, useRef, useState } from "react";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  useDroppable,
} from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import {
  Sparkles,
  GripVertical,
  Building2,
  TrendingUp,
  Layers,
  Target,
  Wallet,
} from "lucide-react";

import { PageHeader } from "../components/common/PageHeader";

import {
  Spinner,
  Avatar,
  Badge,
  Card,
} from "../components/ui";

import { leadsApi, aiApi } from "../lib/services";
import { currency } from "../lib/format";

import {
  PIPELINE_STAGES,
  STAGE_STYLES,
  PRIORITY_STYLES,
} from "../lib/constants";

import { cn } from "../lib/utils";
import { toast } from "sonner";

// Convert MongoDB leads into Kanban Board
const toBoard = (leads) => {
  const board = Object.fromEntries(
    PIPELINE_STAGES.map((stage) => [stage, []])
  );

  for (const lead of leads) {
    (board[lead.status] || board.New).push(lead);
  }

  // Restore saved card ordering
  for (const cards of Object.values(board)) {
    cards.sort(
      (a, b) =>
        (a.order ?? 0) - (b.order ?? 0) ||
        a._id.localeCompare(b._id)
    );
  }

  return board;
};

// Find the column containing a lead
function locate(board, id) {
  return PIPELINE_STAGES.find(
    (stage) =>
      stage === id ||
      board[stage].some((lead) => lead._id === id)
  );
}

// Move lead between columns or reorder within a column
function moveCard(board, id, target, final) {
  const from = locate(board, id);
  const to = locate(board, target);

  if (!from || !to) {
    return board;
  }

  const oldIndex = board[from].findIndex(
    (lead) => lead._id === id
  );

  const newIndex = board[to].findIndex(
    (lead) => lead._id === target
  );

  if (oldIndex < 0) {
    return board;
  }

  // Reorder within the same column
  if (from === to) {
    if (!final || oldIndex === newIndex) {
      return board;
    }

    return {
      ...board,

      [to]: arrayMove(
        board[to],
        oldIndex,
        newIndex < 0
          ? board[to].length - 1
          : newIndex
      ),
    };
  }

  // Move between different columns
  const source = [...board[from]];
  const destination = [...board[to]];

  const [lead] = source.splice(oldIndex, 1);

  destination.splice(
    newIndex < 0 ? destination.length : newIndex,
    0,
    {
      ...lead,
      status: to,
    }
  );

  return {
    ...board,
    [from]: source,
    [to]: destination,
  };
}

// Identify only the leads that require database updates
function changes(before, next) {
  const old = new Map(
    Object.values(before)
      .flat()
      .map((lead) => [lead._id, lead])
  );

  const updates = [];
  const normalized = { ...next };

  for (const status of PIPELINE_STAGES) {
    const unchanged =
      next[status].length === before[status].length &&
      next[status].every(
        (lead, index) =>
          before[status][index]?._id === lead._id
      );

    if (unchanged) {
      continue;
    }

    normalized[status] = next[status].map(
      (lead, order) => {
        const previous = old.get(lead._id);

        if (
          previous.status !== status ||
          previous.order !== order
        ) {
          updates.push({
            id: lead._id,
            status,
            order,
          });
        }

        return {
          ...lead,
          status,
          order,
        };
      }
    );
  }

  return {
    normalized,
    updates,
  };
}

// Main Pipeline Component
export default function Pipeline() {
  const [board, setBoard] = useState(null);

  const [activeId, setActiveId] = useState(null);

  const [saving, setSaving] = useState(false);

  const [failed, setFailed] = useState(false);

  // Store original board for rollback
  const original = useRef(null);

  // Drag activation settings
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    })
  );

  // Fetch leads from MongoDB
  useEffect(() => {
    let live = true;

    leadsApi
      .list()
      .then((res) => {
        if (live) {
          setBoard(toBoard(res.leads));
        }
      })
      .catch(() => {
        if (live) {
          setFailed(true);
        }
      });

    return () => {
      live = false;
    };
  }, []);

  // Error State
  if (failed) {
    return (
      <Card className="p-8 text-center">
        <p className="mb-4 text-sm text-ink-soft">
          Could not load pipeline.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-xl bg-brand-600 px-5 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Retry
        </button>
      </Card>
    );
  }

  // Loading State
  if (!board) {
    return <Spinner />;
  }

  // Currently dragged lead
  const activeLead = Object.values(board)
    .flat()
    .find((lead) => lead._id === activeId);

  // Start Dragging
  function handleDragStart({ active }) {
    original.current = board;

    setActiveId(active.id);
  }

  // Cancel Dragging
  function handleDragCancel() {
    if (original.current) {
      setBoard(original.current);
    }

    original.current = null;

    setActiveId(null);
  }

  // Preview movement between columns
  function handleDragOver({ active, over }) {
    if (!over) {
      return;
    }

    setBoard((previous) =>
      moveCard(
        previous,
        active.id,
        over.id,
        false
      )
    );
  }

  // Save final position in MongoDB
  async function handleDragEnd({ active, over }) {
    const before = original.current;

    if (
      !before ||
      !over ||
      !locate(board, over.id)
    ) {
      handleDragCancel();
      return;
    }

    original.current = null;

    setActiveId(null);

    const next = moveCard(
      board,
      active.id,
      over.id,
      true
    );

    const { normalized, updates } = changes(
      before,
      next
    );

    // Avoid unnecessary API requests
    if (updates.length === 0) {
      setBoard(before);
      return;
    }

    // Optimistic UI update
    setBoard(normalized);

    setSaving(true);

    try {
      await leadsApi.reorder(updates);
    } catch (error) {
      // Rollback UI if API request fails
      setBoard(before);

      toast.error(
        error.message ||
        "Could not save pipeline. Previous position restored."
      );
    } finally {
      setSaving(false);
    }
  }

  // Pipeline Statistics
  const allLeads = Object.values(board).flat();

  const totalValue = allLeads.reduce(
    (sum, lead) => sum + (lead.value || 0),
    0
  );

  const openDeals = allLeads.filter(
    (lead) =>
      lead.status !== "Won" &&
      lead.status !== "Lost"
  );

  const wonLeads = allLeads.filter(
    (lead) => lead.status === "Won"
  );

  const wonValue = wonLeads.reduce(
    (sum, lead) => sum + (lead.value || 0),
    0
  );

  const closedCount =
    wonLeads.length + (board.Lost?.length || 0);

  const winRate =
    closedCount > 0
      ? Math.round(
        (wonLeads.length / closedCount) * 100
      )
      : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Pipeline"
        subtitle={`${allLeads.length} leads · ${currency(
          totalValue,
          { compact: true }
        )} in play`}
      />

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile
          icon={Wallet}
          tint="bg-brand-50 text-brand-600"
          label="Total pipeline"
          value={currency(totalValue, {
            compact: true,
          })}
        />

        <StatTile
          icon={Layers}
          tint="bg-sky-50 text-sky-600"
          label="Open deals"
          value={openDeals.length}
        />

        <StatTile
          icon={Target}
          tint="bg-emerald-50 text-emerald-600"
          label="Won value"
          value={currency(wonValue, {
            compact: true,
          })}
        />

        <StatTile
          icon={TrendingUp}
          tint="bg-violet-50 text-violet-600"
          label="Win rate"
          value={`${winRate}%`}
        />
      </div>

      {/* Drag and Drop Context */}
      <DndContext
        sensors={saving ? [] : sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {PIPELINE_STAGES.map((stage) => (
            <Column
              key={stage}
              stage={stage}
              leads={board[stage]}
            />
          ))}
        </div>

        {/* Dragged Card Preview */}
        <DragOverlay>
          {activeLead ? (
            <LeadCard
              lead={activeLead}
              overlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

// KPI Statistics Card
function StatTile({
  icon: Icon,
  label,
  value,
  tint,
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
            tint
          )}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs text-ink-soft">
            {label}
          </p>

          <p className="font-display text-lg font-bold text-ink">
            {value}
          </p>
        </div>
      </div>
    </Card>
  );
}

// Pipeline Column
function Column({ stage, leads }) {
  const { setNodeRef, isOver } = useDroppable({
    id: stage,
  });

  const style = STAGE_STYLES[stage];

  // Calculate individual column value
  const value = leads.reduce(
    (sum, lead) => sum + (lead.value || 0),
    0
  );

  return (
    <div className="flex w-80 shrink-0 flex-col">
      {/* Colored Top Bar */}
      <div
        className={cn(
          "mb-2 h-1 w-full rounded-full",
          style.bar
        )}
      />

      {/* Column Header */}
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              style.dot
            )}
          />

          <h3 className="text-sm font-semibold text-ink">
            {stage}
          </h3>

          <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-ink-soft shadow-sm border border-line">
            {leads.length}
          </span>
        </div>

        <span className="text-xs font-medium text-ink-soft">
          {currency(value, {
            compact: true,
          })}
        </span>
      </div>

      {/* Droppable Column Body */}
      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-[60vh] flex-1 flex-col gap-3 rounded-3xl border-2 border-dashed border-transparent bg-surface-muted/60 p-3 transition",
          isOver && "border-brand-300 bg-brand-50/60"
        )}
      >
        <SortableContext
          items={leads.map((lead) => lead._id)}
          strategy={verticalListSortingStrategy}
        >
          {leads.map((lead) => (
            <SortableCard
              key={lead._id}
              lead={lead}
            />
          ))}
        </SortableContext>

        {/* Empty Column */}
        {leads.length === 0 && (
          <p className="mt-6 text-center text-xs text-ink-soft">
            Drop leads here
          </p>
        )}
      </div>
    </div>
  );
}

// Sortable Card Wrapper
function SortableCard({ lead }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: lead._id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        isDragging && "opacity-40"
      )}
    >
      <LeadCard
        lead={lead}
        dragHandle={{
          attributes,
          listeners,
        }}
      />
    </div>
  );
}

// Individual Lead Card
function LeadCard({
  lead,
  dragHandle,
  overlay,
}) {
  const [suggesting, setSuggesting] =
    useState(false);

  // AI Suggestion
  const suggest = async (e) => {
    e.stopPropagation();

    setSuggesting(true);

    try {
      const res = await aiApi.leadSummary({
        leadId: lead._id,
      });

      toast(`AI suggestion for ${lead.name}`, {
        description: `${res.nextBestAction} (suggested priority: ${res.suggestedPriority})`,
        duration: 7000,
      });
    } catch (err) {
      toast.error(
        err.message || "AI unavailable"
      );
    } finally {
      setSuggesting(false);
    }
  };

  return (
    <div
      className={cn(
        "group rounded-2xl bg-surface p-3.5 shadow-[var(--shadow-soft)] transition border border-line/60",
        overlay
          ? "shadow-[var(--shadow-pop)] rotate-2"
          : "hover:shadow-[var(--shadow-card)]"
      )}
    >
      {/* Name, Company and Drag Handle */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Avatar
            name={lead.name}
            size="sm"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {lead.name}
            </p>

            <p className="flex items-center gap-1 truncate text-xs text-ink-soft">
              <Building2 className="h-3 w-3 shrink-0" />

              {lead.company || "—"}
            </p>
          </div>
        </div>

        {/* Drag Button */}
        {dragHandle && (
          <button
            type="button"
            {...dragHandle.attributes}
            {...dragHandle.listeners}
            className="touch-none cursor-grab text-ink-soft/50 transition hover:text-ink-soft active:cursor-grabbing"
            aria-label="Drag"
          >
            <GripVertical className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Deal Value and Priority */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-bold text-ink">
          {currency(lead.value)}
        </span>

        <Badge
          className={PRIORITY_STYLES[lead.priority]}
        >
          {lead.priority}
        </Badge>
      </div>

      {/* AI Suggestion Button */}
      {!overlay && (
        <button
          type="button"
          onClick={suggest}
          disabled={suggesting}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-50 py-1.5 text-xs font-medium text-brand-700 opacity-0 transition group-hover:opacity-100 hover:bg-brand-100 disabled:opacity-60"
        >
          <Sparkles
            className={cn(
              "h-3.5 w-3.5",
              suggesting && "animate-pulse"
            )}
          />

          {suggesting
            ? "Thinking…"
            : "AI suggest next step"}
        </button>
      )}
    </div>
  );
}