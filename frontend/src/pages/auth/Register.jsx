import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { User, Mail, Lock, Building2 } from "lucide-react";
import { AuthShell } from "./AuthShell";
import { Button, Field, Input } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      company: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);

    try {
      await registerUser({
        name: data.name.trim(),
        company: data.company.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
      });

      toast.success("Account created! Welcome to AI-CRM 🎉");

      navigate("/", { replace: true });
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <h1 className="text-2xl font-bold text-ink">
        Create your account
      </h1>

      <p className="mt-1.5 text-sm text-ink-soft">
        Start managing your pipeline in minutes.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-4"
      >
        {/* Full Name */}
        <Field label="Full name" error={errors.name?.message}>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

            <Input
              type="text"
              placeholder="Mohan Kumar"
              autoComplete="name"
              className="pl-9"
              {...register("name", {
                required: "Name is required",
                validate: (value) =>
                  value.trim().length > 0 ||
                  "Enter a valid name",
              })}
            />
          </div>
        </Field>

        {/* Company */}
        <Field label="Company" error={errors.company?.message}>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

            <Input
              type="text"
              placeholder="Your Company Name"
              autoComplete="organization"
              className="pl-9"
              {...register("company", {
                maxLength: {
                  value: 120,
                  message: "Maximum 120 characters",
                },
              })}
            />
          </div>
        </Field>

        {/* Email */}
        <Field label="Email" error={errors.email?.message}>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

            <Input
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              className="pl-9"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
          </div>
        </Field>

        {/* Password */}
        <Field label="Password" error={errors.password?.message}>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

            <Input
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              className="pl-9"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters",
                },
                validate: (value) =>
                  new TextEncoder().encode(value).length <= 72 ||
                  "Password cannot exceed 72 bytes",
              })}
            />
          </div>
        </Field>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          size="lg"
          loading={submitting}
          disabled={submitting}
        >
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-brand-700 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}