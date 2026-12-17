import { useState, useEffect } from "react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  Search,
  Menu,
  ChevronDown,
  User,
  LogOut,
} from "lucide-react";

import {
  Avatar,
  IconButton,
  Dropdown,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "../ui";

import { useAuth } from "../../context/AuthContext";

import { cn } from "../../lib/utils";

import { GlobalSearch } from "./GlobalSearch";

import {
  NotificationBell,
} from "./NotificationBell";

// ==========================================
// NAVIGATION LINKS
// ==========================================

const LINKS = [
  {
    to: "/",
    label: "Dashboard",
    end: true,
  },
  {
    to: "/leads",
    label: "Leads",
  },
  {
    to: "/pipeline",
    label: "Pipeline",
  },
  {
    to: "/contacts",
    label: "Contacts",
  },
  {
    to: "/tasks",
    label: "Follow-ups",
  },
];

// ==========================================
// TOP NAVIGATION
// ==========================================

export function TopNav({ onMenuClick }) {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] =
    useState(false);

  // ==========================================
  // GLOBAL SEARCH SHORTCUT
  // ==========================================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();

        setSearchOpen(true);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    logout();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <>
      <header className="flex items-center gap-3">

        {/* Brand */}

        <div className="flex items-center gap-2.5 pr-2">

          <img
            src="/favicon.svg"
            alt="AI-CRM Logo"
            className="h-9 w-9"
          />

          <span className="hidden font-display text-lg font-bold text-ink sm:block">
            AI-CRM
          </span>

        </div>

        {/* Mobile Menu */}

        <button
          type="button"
          onClick={onMenuClick}
          className="
            rounded-xl p-2
            text-ink-soft
            hover:bg-surface-muted
            lg:hidden
          "
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Center Navigation */}

        <nav
          className="
            mx-auto hidden
            items-center gap-1
            rounded-full bg-surface
            p-1.5 shadow-[var(--shadow-soft)]
            lg:flex
          "
        >
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-surface-muted text-ink shadow-sm"
                    : "text-ink-soft hover:text-ink"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side Actions */}

        <div className="ml-auto flex items-center gap-2">

          {/* Global Search */}

          <IconButton
            aria-label="Global search"
            title="Search (Ctrl + K)"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="h-[18px] w-[18px]" />
          </IconButton>

          {/* Dynamic Notifications */}

          <NotificationBell />

          {/* Profile Dropdown */}

          <Dropdown
            trigger={
              <button
                type="button"
                className="
                  flex items-center gap-2
                  rounded-full border
                  border-line bg-surface
                  py-1 pl-1 pr-2.5
                  transition
                  hover:bg-surface-muted
                "
              >
                <Avatar
                  name={user?.name}
                  src={user?.avatar}
                  size="sm"
                />

                <ChevronDown className="h-4 w-4 text-ink-soft" />

              </button>
            }
          >

            <DropdownLabel>
              {user?.email}
            </DropdownLabel>

            <DropdownSeparator />

            <DropdownItem
              onClick={() => navigate("/settings")}
            >
              <User className="h-4 w-4" />

              Profile & settings

            </DropdownItem>

            <DropdownItem
              danger
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />

              Log out

            </DropdownItem>

          </Dropdown>

        </div>

      </header>

      {/* Global Search Dialog */}

      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

    </>
  );
}