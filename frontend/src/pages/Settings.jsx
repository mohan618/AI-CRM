import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  User,
  Lock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Shield,
  Mail,
  KeyRound,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Input,
  Field,
  Badge,
  Avatar,
  Spinner,
} from "../components/ui";

import { PageHeader } from "../components/common/PageHeader";
import { useAuth } from "../context/AuthContext";
import { authApi, aiApi } from "../lib/services";
import { shortDate } from "../lib/format";
import { cn } from "../lib/utils";

// ==========================================
// SECTION ICON
// ==========================================

function SectionIcon({ icon: Icon, className }) {
  return (
    <div
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50",
        className
      )}
    >
      <Icon className="h-4 w-4 text-brand-700" />
    </div>
  );
}

// ==========================================
// 1. PROFILE SETTINGS
// ==========================================

function ProfileCard({ user, updateUser }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
      isDirty,
    },
  } = useForm({
    defaultValues: {
      name: "",
      company: "",
      avatar: "",
    },
  });

  // Load current user information
  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name || "",
      company: user.company || "",
      avatar: user.avatar || "",
    });
  }, [user, reset]);

  // Update profile
  const onSubmit = async (form) => {
    try {
      const payload = {
        name: form.name.trim(),
        company: form.company.trim(),
        avatar: form.avatar.trim(),
      };

      const res = await authApi.updateProfile(payload);

      updateUser(res.user);

      reset({
        name: res.user.name || "",
        company: res.user.company || "",
        avatar: res.user.avatar || "",
      });

      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(
        err.message || "Could not update profile"
      );
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <SectionIcon icon={User} />

          <div>
            <CardTitle>Profile</CardTitle>

            <CardDescription>
              Update your personal information.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        {/* Profile Preview */}

        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-line bg-surface-muted px-4 py-3">
          <Avatar
            name={user?.name}
            src={user?.avatar}
            size="lg"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {user?.name}
            </p>

            <p className="truncate text-xs text-ink-soft">
              {user?.email}
            </p>

            {user?.company && (
              <p className="mt-1 truncate text-xs text-brand-700">
                {user.company}
              </p>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Full Name */}

            <Field
              label="Full name"
              error={errors.name?.message}
              className="sm:col-span-2"
            >
              <Input
                placeholder="Your full name"
                autoComplete="name"
                {...register("name", {
                  required: "Name is required",

                  maxLength: {
                    value: 120,
                    message: "Maximum 120 characters",
                  },

                  validate: (value) =>
                    value.trim().length > 0 ||
                    "Name cannot be empty",
                })}
              />
            </Field>

            {/* Company */}

            <Field
              label="Company"
              error={errors.company?.message}
            >
              <Input
                placeholder="Your company"
                autoComplete="organization"
                {...register("company", {
                  maxLength: {
                    value: 120,
                    message: "Maximum 120 characters",
                  },
                })}
              />
            </Field>

            {/* Email */}

            <Field label="Email address">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/50" />

                <Input
                  value={user?.email || ""}
                  disabled
                  readOnly
                  className="pl-9"
                />
              </div>

              <p className="mt-1 text-xs text-ink-soft">
                Email address cannot be changed.
              </p>
            </Field>

            {/* Avatar URL */}

            <Field
              label="Avatar URL"
              error={errors.avatar?.message}
              className="sm:col-span-2"
            >
              <Input
                type="url"
                placeholder="https://example.com/photo.jpg"
                {...register("avatar", {
                  maxLength: {
                    value: 2048,
                    message: "Avatar URL is too long",
                  },

                  validate: (value) => {
                    if (!value?.trim()) return true;

                    try {
                      const url = new URL(value.trim());

                      return (
                        (
                          url.protocol === "https:" &&
                          !url.username &&
                          !url.password
                        ) ||
                        "Enter a valid HTTPS image URL"
                      );
                    } catch {
                      return "Invalid avatar URL";
                    }
                  },
                })}
              />

              <p className="mt-1 text-xs text-ink-soft">
                Enter an HTTPS image URL or leave it
                empty to use your initials.
              </p>
            </Field>
          </div>

          {/* Save Button */}

          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              disabled={!isDirty || isSubmitting}
              onClick={() => reset()}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              loading={isSubmitting}
              disabled={!isDirty || isSubmitting}
            >
              Save changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// ==========================================
// REUSABLE PASSWORD INPUT
// ==========================================

function PasswordInput({
  registration,
  placeholder,
  autoComplete,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/50" />

      <Input
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="pl-9 pr-11"
        {...registration}
      />

      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft transition hover:text-brand-700"
        aria-label={
          visible ? "Hide password" : "Show password"
        }
      >
        {visible ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

// ==========================================
// 2. SECURITY AND PASSWORD CHANGE
// ==========================================

function SecurityCard({ logout }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Change Password
  const onSubmit = async (form) => {
    try {
      await authApi.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      reset();

      // Remove existing authentication session
      logout();

      toast.success(
        "Password changed successfully. Please login again."
      );

      navigate("/login", {
        replace: true,
      });

    } catch (err) {
      toast.error(
        err.message || "Could not change password"
      );
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <SectionIcon icon={Lock} />

          <div>
            <CardTitle>Security</CardTitle>

            <CardDescription>
              Change your account password.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {/* Current Password */}

          <Field
            label="Current password"
            error={errors.currentPassword?.message}
          >
            <PasswordInput
              placeholder="Enter current password"
              autoComplete="current-password"
              registration={register(
                "currentPassword",
                {
                  required:
                    "Current password is required",
                }
              )}
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* New Password */}

            <Field
              label="New password"
              error={errors.newPassword?.message}
            >
              <PasswordInput
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                registration={register("newPassword", {
                  required: "New password is required",

                  minLength: {
                    value: 8,
                    message:
                      "Minimum 8 characters required",
                  },

                  validate: (value) => {
                    if (!value.trim()) {
                      return "Password cannot be blank";
                    }

                    if (
                      new TextEncoder().encode(value)
                        .length > 72
                    ) {
                      return "Password exceeds 72 bytes";
                    }

                    if (
                      value ===
                      getValues("currentPassword")
                    ) {
                      return "New password must be different";
                    }

                    return true;
                  },
                })}
              />
            </Field>

            {/* Confirm Password */}

            <Field
              label="Confirm new password"
              error={errors.confirmPassword?.message}
            >
              <PasswordInput
                placeholder="Re-enter new password"
                autoComplete="new-password"
                registration={register(
                  "confirmPassword",
                  {
                    required:
                      "Please confirm your password",

                    validate: (value) =>
                      value === getValues("newPassword") ||
                      "Passwords do not match",
                  }
                )}
              />
            </Field>
          </div>

          {/* Security Information */}

          <div className="flex items-start gap-2 rounded-2xl border border-brand-100 bg-brand-50/60 p-3">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />

            <p className="text-xs leading-relaxed text-brand-700">
              Changing your password will sign you
              out of all devices. You will need to
              login again with your new password.
            </p>
          </div>

          {/* Update Password */}

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              Update password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// ==========================================
// 3. AI INTEGRATION STATUS
// ==========================================

function AiIntegrationCard() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchStatus = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await aiApi.status();

        if (active) {
          setStatus(res);
        }

      } catch (err) {
        if (active) {
          setStatus(null);

          setError(
            err.message ||
            "Could not load AI configuration"
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStatus();

    return () => {
      active = false;
    };
  }, [refresh]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SectionIcon icon={Sparkles} />

            <div>
              <CardTitle>AI Integration</CardTitle>

              <CardDescription>
                AI provider and model configuration.
              </CardDescription>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() =>
              setRefresh((prev) => prev + 1)
            }
            className="rounded-lg p-2 text-ink-soft transition hover:bg-surface-muted hover:text-brand-700 disabled:opacity-50"
            title="Refresh AI status"
            aria-label="Refresh AI status"
          >
            <RefreshCw
              className={cn(
                "h-4 w-4",
                loading && "animate-spin"
              )}
            />
          </button>
        </div>
      </CardHeader>

      <CardContent className="pt-5">

        {/* Loading State */}

        {loading && (
          <div className="flex justify-center py-6">
            <Spinner />
          </div>
        )}

        {/* Error State */}

        {!loading && error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <div className="flex items-center gap-2 text-rose-700">
              <AlertCircle className="h-4 w-4" />

              <p className="text-sm font-medium">
                {error}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() =>
                setRefresh((prev) => prev + 1)
              }
            >
              Retry
            </Button>
          </div>
        )}

        {/* AI Configuration */}

        {!loading && !error && status && (
          <div className="space-y-4">

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface-muted px-4 py-4">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                  <Sparkles className="h-5 w-5 text-brand-700" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-ink">
                    {status.provider || "Unknown"}
                  </p>

                  <p className="text-xs text-ink-soft">
                    AI Provider
                  </p>
                </div>
              </div>

              <Badge
                className={
                  status.configured
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border border-amber-200 bg-amber-50 text-amber-700"
                }
              >
                <span className="flex items-center gap-1.5">
                  {status.configured ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5" />
                  )}

                  {status.configured
                    ? "Configured"
                    : "Not configured"}
                </span>
              </Badge>
            </div>

            {/* AI Model */}

            <div className="rounded-2xl border border-line bg-surface-muted px-4 py-3">
              <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-ink-soft">
                AI Model
              </p>

              <p className="break-all font-mono text-sm font-medium text-ink">
                {status.model || "Unavailable"}
              </p>
            </div>

            {/* AI Features */}

            {status.configured && (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-ink">
                  AI Features
                </p>

                {[
                  "AI Lead Summary",
                  "AI Risk Assessment",
                  "AI Email Generator",
                  "AI Sales Insights",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />

                    <span className="text-sm text-ink-soft">
                      {feature}
                    </span>
                  </div>
                ))}

                <p className="text-xs leading-relaxed text-ink-soft">
                  The Groq API key is configured on
                  the server. Live availability and
                  usage limits may vary.
                </p>
              </div>
            )}

            {/* Missing Configuration */}

            {!status.configured && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm font-medium text-amber-800">
                  AI configuration required
                </p>

                <p className="mt-1 text-xs leading-relaxed text-amber-700">
                  Contact your administrator to
                  configure the Groq integration.
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ==========================================
// 4. ACCOUNT INFORMATION
// ==========================================

function AccountCard({ user, logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    toast.success("Logged out successfully");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <SectionIcon icon={Shield} />

          <div>
            <CardTitle>Account</CardTitle>

            <CardDescription>
              Your account details and session.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Role */}

          <div className="rounded-2xl border border-line bg-surface-muted px-4 py-3">
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-ink-soft">
              Role
            </p>

            <Badge className="border border-brand-200/60 bg-brand-50 capitalize text-brand-700">
              {user?.role || "Member"}
            </Badge>
          </div>

          {/* Registration Date */}

          <div className="rounded-2xl border border-line bg-surface-muted px-4 py-3">
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-ink-soft">
              Member since
            </p>

            <p className="text-sm font-semibold text-ink">
              {user?.createdAt
                ? shortDate(user.createdAt)
                : "Unavailable"}
            </p>
          </div>
        </div>

        {/* Logout */}

        <div className="flex justify-end">
          <Button
            type="button"
            variant="danger"
            onClick={handleLogout}
          >
            Log out
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ==========================================
// 5. MAIN SETTINGS PAGE
// ==========================================

export default function Settings() {
  const {
    user,
    updateUser,
    logout,
    loading,
  } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-64 place-items-center">
        <Spinner />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your account and integrations."
      />

      <ProfileCard
        user={user}
        updateUser={updateUser}
      />

      <SecurityCard logout={logout} />

      <AiIntegrationCard />

      <AccountCard
        user={user}
        logout={logout}
      />
    </div>
  );
}