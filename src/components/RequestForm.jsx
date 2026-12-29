import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Globe2,
  Mail,
  Send,
  Loader2,
} from "lucide-react";

const COUNTRY_API = "https://countriesnow.space/api/v0.1/countries/codes";

const FALLBACK_COUNTRIES = [
  { name: "Australia", code: "AU", dial_code: "+61" },
  { name: "Canada", code: "CA", dial_code: "+1" },
  { name: "France", code: "FR", dial_code: "+33" },
  { name: "Germany", code: "DE", dial_code: "+49" },
  { name: "India", code: "IN", dial_code: "+91" },
  { name: "Ireland", code: "IE", dial_code: "+353" },
  { name: "Japan", code: "JP", dial_code: "+81" },
  { name: "Netherlands", code: "NL", dial_code: "+31" },
  { name: "New Zealand", code: "NZ", dial_code: "+64" },
  { name: "Singapore", code: "SG", dial_code: "+65" },
  { name: "United Arab Emirates", code: "AE", dial_code: "+971" },
  { name: "United Kingdom", code: "GB", dial_code: "+44" },
  { name: "United States", code: "US", dial_code: "+1" },
];

const RequestForm = ({
  title = "Request Expert",
  subtitle = "Tell us what you’re building and we’ll help match you with the right developers.",
  badgeText = "Quick Hire",
  buttonText = "Submit Request",
  textareaPlaceholder = "Tell us about your tech stack and hiring needs...",
  theme = { primary: "#286b94", secondary: "#1e3a8a" },
  className = "",
}) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [countryError, setCountryError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [messageError, setMessageError] = useState(false);
  const [apiError, setApiError] = useState("");

  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countrySearch, setCountrySearch] = useState("");
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] =
    useState(false);

  const countryDropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    const loadCountries = async () => {
      let availableCountries = FALLBACK_COUNTRIES;

      try {
        const response = await fetch(COUNTRY_API, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Country list unavailable");
        }

        const result = await response.json();

        if (
          !result.error &&
          Array.isArray(result.data) &&
          result.data.length
        ) {
          availableCountries = result.data
            .filter((country) => country.name && country.dial_code)
            .sort((a, b) => a.name.localeCompare(b.name));
        }
      } catch (error) {
        if (error.name === "AbortError") return;
      }

      if (controller.signal.aborted) return;

      setCountries(availableCountries);

      const india = availableCountries.find(
        (country) =>
          country.code === "IN" || country.name === "India"
      );

      if (india) {
        setSelectedCountry(india);

        setFormData((current) => ({
          ...current,
          country: india.name,
          countryCode: india.dial_code,
        }));
      }

      setLoadingCountries(false);
    };

    loadCountries();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!isCountryDropdownOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (!countryDropdownRef.current?.contains(event.target)) {
        setIsCountryDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isCountryDropdownOpen]);

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();

    if (!query) return countries;

    return countries.filter(
      (country) =>
        country.name.toLowerCase().includes(query) ||
        country.dial_code.includes(query)
    );
  }, [countries, countrySearch]);

  const handleChange = (event) => {
    if (isSubmitting) return;

    const { name } = event.target;

    const value =
      name === "phone"
        ? event.target.value.replace(/\D/g, "").slice(0, 15)
        : event.target.value;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setFormSubmitted(false);
    setApiError("");

    if (name === "phone") {
      setPhoneError(false);
    }

    if (name === "message" && messageError) {
      setMessageError(value.trim().length < 20);
    }
  };

  const validatePhone = (value) => {
    const digitCount = value.replace(/\D/g, "").length;

    if (
      selectedCountry?.code === "IN" ||
      selectedCountry?.name === "India"
    ) {
      return digitCount === 10;
    }

    return digitCount >= 7 && digitCount <= 15;
  };

  const handleSelectCountry = (country) => {
    if (isSubmitting) return;

    setSelectedCountry(country);

    setFormData((current) => ({
      ...current,
      country: country.name,
      countryCode: country.dial_code,
      phone: "",
    }));

    setPhoneError(false);
    setCountrySearch("");
    setIsCountryDropdownOpen(false);
    setCountryError(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setApiError("");
    setFormSubmitted(false);

    if (!selectedCountry) {
      setCountryError(true);
      setIsCountryDropdownOpen(true);
      return;
    }

    if (!validatePhone(formData.phone)) {
      setPhoneError(true);
      return;
    }

    if (formData.message.trim().length < 20) {
      setMessageError(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: formData.name.trim(),
        businessEmail: formData.email.trim(),
        country: formData.country,
        countryCode: formData.countryCode,
        mobileNumber: formData.phone,
        message: formData.message.trim(),
      };

      const apiUrl = import.meta.env.DEV ? "/api" : `${import.meta.env.VITE_API_URL}/api`;
      const res = await fetch(`${apiUrl}/hire`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message ||
            "Something went wrong. Please try again."
        );
      }

      setFormSubmitted(true);

      const india =
        countries.find(
          (country) =>
            country.code === "IN" || country.name === "India"
        ) || countries[0];

      setFormData({
        name: "",
        email: "",
        country: india?.name || "",
        countryCode: india?.dial_code || "+91",
        phone: "",
        message: "",
      });

      setSelectedCountry(india || null);
      setCountrySearch("");
      setPhoneError(false);
      setMessageError(false);
      setCountryError(false);
      setIsCountryDropdownOpen(false);
    } catch (error) {
      setApiError(
        error.message ||
          "Failed to submit request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#286b94] focus:ring-4 focus:ring-[#286b94]/10 disabled:cursor-not-allowed disabled:opacity-70 dark:border-white/10 dark:bg-[#060c17] dark:text-white dark:placeholder:text-slate-500";

  const isIndia =
    selectedCountry?.code === "IN" ||
    selectedCountry?.name === "India";

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      aria-busy={isSubmitting}
      className={`relative rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-2xl shadow-slate-200/50 backdrop-blur-2xl sm:p-8 dark:border-blue-500/25 dark:bg-[#0a1325]/95 dark:shadow-none ${className}`}
    >
      {badgeText && (
        <div
          className="absolute -top-3 right-6 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg"
          style={{ background: theme.primary }}
        >
          {badgeText}
        </div>
      )}

      <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mb-6 mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {subtitle}
      </p>

      {formSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="mb-5 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"
        >
          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
          />

          <p className="text-xs leading-5 text-emerald-800 dark:text-emerald-300">
            Your request has been submitted successfully!
            Our team will review it and get back to you shortly.
          </p>
        </motion.div>
      )}

      {apiError && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-500/10"
        >
          <p className="text-xs leading-5 text-red-800 dark:text-red-300">
            {apiError}
          </p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset
          disabled={isSubmitting}
          className="space-y-4"
        >
          <div className="space-y-4">
            <div>
              <label
                htmlFor="request-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Your full name <span className="text-red-500">*</span>
              </label>

              <input
                id="request-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="request-email"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Business email <span className="text-red-500">*</span>
              </label>

              <input
                id="request-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClassName}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="request-country"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Country <span className="text-red-500">*</span>
              </label>

              <div className="relative" ref={countryDropdownRef}>
                <button
                  id="request-country"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isCountryDropdownOpen}
                  aria-required="true"
                  aria-invalid={countryError}
                  disabled={loadingCountries || isSubmitting}
                  onClick={() =>
                    setIsCountryDropdownOpen((open) => !open)
                  }
                  className={`${inputClassName} flex items-center justify-between gap-2 text-left`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Globe2
                      size={15}
                      className="shrink-0 text-[#286b94] dark:text-blue-400"
                    />

                    <span className="truncate">
                      {loadingCountries
                        ? "Loading countries..."
                        : selectedCountry
                          ? `${selectedCountry.name} (${selectedCountry.dial_code})`
                          : "Select Country"}
                    </span>
                  </span>

                  <ChevronDown
                    size={15}
                    className={`shrink-0 text-slate-400 transition-transform ${
                      isCountryDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isCountryDropdownOpen && !loadingCountries && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
                    <input
                      type="search"
                      value={countrySearch}
                      onChange={(event) =>
                        setCountrySearch(event.target.value)
                      }
                      autoFocus
                      placeholder="Search country or code..."
                      aria-label="Search countries"
                      className="mb-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />

                    <div role="listbox" className="max-h-48 overflow-y-auto">
                      {filteredCountries.length ? (
                        filteredCountries.map((country) => (
                          <button
                            key={`${country.code}-${country.name}`}
                            type="button"
                            role="option"
                            aria-selected={
                              selectedCountry?.name === country.name
                            }
                            onClick={() =>
                              handleSelectCountry(country)
                            }
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                              selectedCountry?.name === country.name
                                ? "bg-blue-50 font-bold text-[#276ea5] dark:bg-blue-950/40 dark:text-sky-400"
                                : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            }`}
                          >
                            <span>{country.name}</span>

                            <span className="font-mono text-[10px] text-slate-400">
                              {country.dial_code}
                            </span>
                          </button>
                        ))
                      ) : (
                        <p className="p-3 text-center text-xs text-slate-400">
                          No country found
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {countryError && (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                  Please select your country.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="request-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Mobile number <span className="text-red-500">*</span>
              </label>

              <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-all focus-within:border-[#286b94] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#286b94]/10 dark:border-white/10 dark:bg-[#060c17] dark:focus-within:bg-slate-950">
                <span className="flex min-w-14 items-center justify-center border-r border-slate-200 bg-slate-100 px-3 font-mono text-xs font-bold text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300">
                  {formData.countryCode}
                </span>

                <input
                  id="request-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel-national"
                  aria-label="Mobile number"
                  aria-invalid={phoneError}
                  placeholder="9876543210"
                  maxLength={isIndia ? 10 : 15}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={() => {
                    if (
                      formData.phone &&
                      !validatePhone(formData.phone)
                    ) {
                      setPhoneError(true);
                    }
                  }}
                  className="w-full bg-transparent px-3.5 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {phoneError && (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                  {isIndia
                    ? "Enter a valid 10-digit mobile number"
                    : "Enter a mobile number with 7 to 15 digits"}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="request-message"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Project requirements
            </label>

            <textarea
              id="request-message"
              name="message"
              rows={3}
              required
              minLength={20}
              maxLength={2000}
              aria-invalid={messageError}
              placeholder={textareaPlaceholder}
              value={formData.message}
              onChange={handleChange}
              onBlur={() => {
                if (formData.message.trim().length < 20) {
                  setMessageError(true);
                }
              }}
              className={`${inputClassName} resize-y`}
            />

            <div className="mt-1.5 flex items-start justify-between gap-3">
              {messageError ? (
                <p className="text-xs text-red-600 dark:text-red-400" role="alert">
                  Please enter at least 20 characters about your requirements.
                </p>
              ) : (
                <span className="text-[11px] text-slate-400">
                  At least 20 characters
                </span>
              )}

              <span className="shrink-0 text-[11px] text-slate-400" aria-live="polite">
                {formData.message.length}/2000
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/3">
            <div className="flex items-start gap-2.5">
              <Mail
                size={16}
                className="mt-0.5 shrink-0 text-[#286b94] dark:text-blue-400"
              />

              <p className="text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                Your information is kept confidential and will only be used to respond to your request.
              </p>
            </div>
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting || loadingCountries}
          aria-busy={isSubmitting}
          className={`group inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 ${
            isSubmitting || loadingCountries
              ? "cursor-not-allowed opacity-80"
              : "cursor-pointer hover:-translate-y-0.5 hover:shadow-xl"
          }`}
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2
                size={17}
                className="animate-spin"
                aria-hidden="true"
              />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <span>{buttonText}</span>

              <Send
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {isSubmitting && (
          <p
            className="text-center text-xs text-slate-500 dark:text-slate-400"
            role="status"
            aria-live="polite"
          >
            Please wait while we process your request. Do not close this page.
          </p>
        )}
      </form>
    </motion.div>
  );
};

export default RequestForm;