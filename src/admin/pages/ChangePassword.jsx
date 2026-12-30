
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  Loader2,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Check,
  X,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Card, Field, inputCls, ErrorAlert } from "../components/ui";
import { changePasswordApi } from "../api";

const BRAND = "#447bbb";
const BRAND2 = "#2d5a9e";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
};

const PASSWORD_RULES = [
  { text: "At least 8 characters", test: (v) => v.length >= 8 },
  { text: "Maximum 128 characters", test: (v) => v.length <= 128 },
  { text: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { text: "One lowercase letter", test: (v) => /[a-z]/.test(v) },
  { text: "At least one number", test: (v) => /[0-9]/.test(v) },
  {
    text: "One special character",
    test: (v) => /[!@#$%^&*(),.?":{}|<>]/.test(v),
  },
];

const COMMON_PASSWORDS = [
  "password",
  "12345678",
  "qwerty",
  "abc123",
  "password123",
  "admin",
  "letmein",
  "welcome",
  "monkey",
  "dragon",
];

const validatePassword = (password) => {
  if (!password) return ["Password is required"];

  const errors = PASSWORD_RULES
    .filter((rule) => !rule.test(password))
    .map((rule) => rule.text);

  if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
    errors.push("Please choose a less common password");
  }

  return errors;
};

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  show,
  onToggle,
  autoComplete,
  error,
}) => (
  <Field label={label} required>
    <div className="relative group">
      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#447bbb] transition-colors" />

      <input
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        required
        maxLength={128}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`${inputCls} !h-10 !pl-10 !pr-11 !rounded-lg text-sm focus:!border-[#447bbb] focus:!ring-2 focus:!ring-[#447bbb]/15 ${error ? "!border-red-400" : ""
          }`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#447bbb] transition-colors cursor-pointer"
      >
        {show ? (
          <EyeOff className="w-4 h-4" />
        ) : (
          <Eye className="w-4 h-4" />
        )}
      </button>
    </div>

    {error && (
      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
        <AlertCircle className="w-3 h-3 shrink-0" />
        {error}
      </p>
    )}
  </Field>
);

const ChangePassword = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const redirectPath =
    user?.role === "admin" ? "/admin/dashboard" : "/admin/blogs";

  const passwordErrors = useMemo(
    () => (form.newPassword ? validatePassword(form.newPassword) : []),
    [form.newPassword]
  );

  const passwordScore = PASSWORD_RULES.filter((rule) =>
    rule.test(form.newPassword)
  ).length;

  const strength =
    passwordScore <= 2
      ? { label: "Weak", color: "bg-red-500", text: "text-red-500" }
      : passwordScore <= 4
        ? {
          label: "Fair",
          color: "bg-amber-500",
          text: "text-amber-500",
        }
        : passwordScore === 5
          ? {
            label: "Good",
            color: "bg-[#447bbb]",
            text: "text-[#447bbb]",
          }
          : {
            label: "Strong",
            color: "bg-emerald-500",
            text: "text-emerald-500",
          };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess(false);
    setSubmitted(true);

    if (!form.currentPassword) {
      setError("Please enter your current password.");
      return;
    }

    const validationErrors = validatePassword(form.newPassword);

    if (validationErrors.length > 0) {
      setError("Please meet all password requirements before continuing.");
      return;
    }

    if (form.currentPassword === form.newPassword) {
      setError("Your new password must be different from your current password.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await changePasswordApi(
        form.currentPassword,
        form.newPassword
      );

      setSuccess(true);

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setSubmitted(false);
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to change password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-1 pb-2">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate(redirectPath)}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-[#447bbb] hover:bg-[#447bbb]/5 transition cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Change Password
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Manage your account security and credentials.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#447bbb]/10 border border-[#447bbb]/15 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#447bbb]" />
          <span className="text-[11px] font-semibold text-[#447bbb]">
            Account Security
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,600px)_260px] gap-3 items-start">
        {/* Form Card */}
        <Card className="!p-0 overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm">

          {/* Card Header */}
          <div className="relative px-4 sm:px-5 py-3 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-[#447bbb]/5 blur-3xl pointer-events-none" />

            <div className="relative flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0"
                style={{ background: GRADIENTS.primary }}
              >
                <KeyRound className="w-4 h-4" />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-white">
                  Update Your Password
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Enter your current password and create a new one.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3">

            <PasswordInput
              label="Current Password"
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
              placeholder="Enter your current password"
              show={showCurrent}
              onToggle={() => setShowCurrent((v) => !v)}
              autoComplete="current-password"
            />

            <div className="border-t border-dashed border-slate-200 dark:border-slate-700" />

            <PasswordInput
              label="New Password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              placeholder="Create a strong new password"
              show={showNew}
              onToggle={() => setShowNew((v) => !v)}
              autoComplete="new-password"
              error={
                submitted && passwordErrors.length > 0
                  ? passwordErrors[0]
                  : ""
              }
            />

            {/* Password Strength */}
            {form.newPassword && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Password strength
                  </span>

                  <span className={`text-[11px] font-bold ${strength.text}`}>
                    {strength.label}
                  </span>
                </div>

                <div className="flex gap-1 h-1 mb-2">
                  {PASSWORD_RULES.map((rule, index) => (
                    <div
                      key={index}
                      className={`flex-1 rounded-full ${rule.test(form.newPassword)
                          ? strength.color
                          : "bg-slate-200 dark:bg-slate-700"
                        }`}
                    />
                  ))}
                </div>

                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {passwordErrors.length === 0
                    ? "Your password meets all requirements."
                    : `${passwordScore} of 6 requirements completed.`}
                </p>
              </div>
            )}

            <PasswordInput
              label="Confirm New Password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your new password"
              show={showConfirm}
              onToggle={() => setShowConfirm((v) => !v)}
              autoComplete="new-password"
              error={
                submitted &&
                  form.confirmPassword &&
                  form.newPassword !== form.confirmPassword
                  ? "Passwords do not match."
                  : ""
              }
            />

            {form.confirmPassword && (
              <div
                className={`flex items-center gap-1.5 text-[11px] ${form.newPassword === form.confirmPassword
                    ? "text-emerald-500"
                    : "text-red-500"
                  }`}
              >
                {form.newPassword === form.confirmPassword ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}

                {form.newPassword === form.confirmPassword
                  ? "Passwords match"
                  : "Passwords do not match"}
              </div>
            )}

            <ErrorAlert>{error}</ErrorAlert>

            {/* Success */}
            {success && (
              <div className="flex items-center gap-2.5 p-3 rounded-lg border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />

                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Password updated successfully!
                  </p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                    Your account password has been changed.
                  </p>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">

              <button
                type="button"
                onClick={() => navigate(redirectPath)}
                disabled={loading}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/5 transition cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="group relative flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: GRADIENTS.primary,
                  boxShadow: "0 3px 12px rgba(68,123,187,0.22)",
                }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <span className="relative flex items-center gap-2">
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Update Password
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>
        </Card>

        {/* Right Sidebar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">

          {/* Requirements */}
          <Card className="!p-4 border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm">

            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#447bbb]/10 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#447bbb]" />
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-800 dark:text-white">
                  Password Requirements
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Security checklist
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {PASSWORD_RULES.map((rule, index) => {
                const passed = rule.test(form.newPassword);

                return (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${passed
                          ? "bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                        }`}
                    >
                      {passed ? (
                        <Check className="w-2.5 h-2.5" />
                      ) : (
                        <X className="w-2.5 h-2.5" />
                      )}
                    </div>

                    <span
                      className={`text-[11px] ${passed
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-500 dark:text-slate-400"
                        }`}
                    >
                      {rule.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-[#447bbb] shrink-0 mt-0.5" />
              <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                Avoid common passwords such as password, 12345678 or qwerty.
              </p>
            </div>
          </Card>

          {/* Security Tips */}
          <Card className="!p-4 border border-[#447bbb]/15 bg-[#447bbb]/[0.04] dark:bg-[#447bbb]/[0.08] shadow-sm">

            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#447bbb]/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#447bbb]" />
              </div>

              <h3 className="text-xs font-bold text-slate-800 dark:text-white">
                Security Tips
              </h3>
            </div>

            <ul className="space-y-2.5 text-[11px] text-slate-600 dark:text-slate-400">
              {[
                "Use a unique password for your account.",
                "Never share your password with anyone.",
                "Avoid using personal information.",
                "Use a trusted password manager.",
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-3 h-3 shrink-0 text-[#447bbb] mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
