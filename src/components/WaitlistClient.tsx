"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Clock,
  Users,
  Phone,
  RefreshCw,
  CheckCircle2,
  BellRing,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";

interface WaitlistClientProps {
  brandName: string;
  city: string;
  hours: string;
  phone: string;
  whatsappNumber: string;
}

interface WaitlistStatusEntry {
  id: string;
  queueCode: string;
  queueNumber: number;
  queueDate: string;
  guestName: string;
  guests: number;
  seatingPreference: string;
  notes: string | null;
  status: string;
  estimatedWaitMins: number;
  notifiedAt: string | null;
  seatedAt: string | null;
  createdAt: string;
}

interface QueueSummary {
  waitingCount: number;
  lastCalledNumber: number;
  nextQueueNumber: number;
  estimatedWaitMins: number;
}

const STORAGE_KEY = "eloura_waitlist_pass_code";
const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 8, 10];
const SEATING_OPTIONS = [
  "First Available",
  "Candlelit Booth",
  "The Curved Bar",
  "Velvet Long Table",
];

export function WaitlistClient({
  brandName,
  city,
  hours,
  phone,
  whatsappNumber,
}: WaitlistClientProps) {
  const searchParams = useSearchParams();

  const [summary, setSummary] = useState<QueueSummary>({
    waitingCount: 0,
    lastCalledNumber: 0,
    nextQueueNumber: 1,
    estimatedWaitMins: 10,
  });

  // Form fields
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState("First Available");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Active Pass / Status Tracking
  const [activeEntry, setActiveEntry] = useState<WaitlistStatusEntry | null>(null);
  const [partiesAhead, setPartiesAhead] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [lookupCode, setLookupCode] = useState("");
  const [lookupError, setLookupError] = useState("");

  const fetchSummary = useCallback(async () => {
    try {
      const res = await fetch("/api/waitlist?summary=true", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setSummary(data);
      }
    } catch {
      // ignore transient error
    }
  }, []);

  const fetchPassStatus = useCallback(async (code: string, quiet = false) => {
    if (!code) return false;
    if (!quiet) setRefreshing(true);
    try {
      const res = await fetch(`/api/waitlist?code=${encodeURIComponent(code)}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setActiveEntry(data.entry);
        setPartiesAhead(data.partiesAhead ?? 0);
        setLookupError("");
        return true;
      }
      if (!quiet) setLookupError("Pass code not found for today.");
      return false;
    } catch {
      return false;
    } finally {
      if (!quiet) setRefreshing(false);
    }
  }, []);

  // Load pass code from URL (?code=) or localStorage on mount
  useEffect(() => {
    fetchSummary();
    const urlCode = searchParams.get("code")?.trim();
    if (urlCode) {
      localStorage.setItem(STORAGE_KEY, urlCode);
      fetchPassStatus(urlCode, true);
      return;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        fetchPassStatus(saved, true);
      }
    } catch {
      // ignore storage errors
    }
  }, [searchParams, fetchSummary, fetchPassStatus]);

  // Live poll every 10 seconds while user has an active WAITING or NOTIFIED pass
  useEffect(() => {
    const id = setInterval(() => {
      fetchSummary();
      if (
        activeEntry &&
        (activeEntry.status === "WAITING" || activeEntry.status === "NOTIFIED")
      ) {
        fetchPassStatus(activeEntry.queueCode, true);
      }
    }, 10000);
    return () => clearInterval(id);
  }, [activeEntry, fetchSummary, fetchPassStatus]);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          guestPhone,
          guests,
          seatingPreference,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to join the waiting list.");
        setSubmitting(false);
        return;
      }

      setActiveEntry(data.entry);
      setPartiesAhead(data.partiesAhead ?? 0);
      try {
        localStorage.setItem(STORAGE_KEY, data.entry.queueCode);
      } catch {
        // ignore
      }
      fetchSummary();
    } catch {
      setError("Network error. Please inform our host at the door.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleResetPass() {
    setActiveEntry(null);
    setGuestName("");
    setGuestPhone("");
    setNotes("");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  async function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = lookupCode.trim().toUpperCase();
    if (!cleaned) return;
    const ok = await fetchPassStatus(cleaned);
    if (ok) {
      try {
        localStorage.setItem(STORAGE_KEY, cleaned);
      } catch {
        // ignore
      }
    }
  }

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 pb-24">
      {/* Apple Store Style Live Door Queue Metrics Cards */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-10">
        <div className="bg-cream rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-black/[0.06]">
          <p className="text-[11px] sm:text-xs font-medium text-taupe">
            Parties Waiting
          </p>
          <p className="font-display text-3xl sm:text-5xl font-semibold text-espresso mt-1.5 tabular-nums">
            {summary.waitingCount}
          </p>
        </div>
        <div className="bg-cream rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-black/[0.06]">
          <p className="text-[11px] sm:text-xs font-medium text-taupe">
            Last Called
          </p>
          <p className="font-display text-3xl sm:text-5xl font-semibold text-terracotta mt-1.5 tabular-nums">
            {summary.lastCalledNumber > 0
              ? `#${String(summary.lastCalledNumber).padStart(2, "0")}`
              : "—"}
          </p>
        </div>
        <div className="bg-cream rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-black/[0.06]">
          <p className="text-[11px] sm:text-xs font-medium text-taupe">
            Est. Door Wait
          </p>
          <p className="font-display text-3xl sm:text-5xl font-semibold text-espresso mt-1.5 tabular-nums">
            ~{summary.estimatedWaitMins}m
          </p>
        </div>
      </div>

      {/* Main Spread: Active Queue Pass OR Self-Service Join Form */}
      {activeEntry ? (
        <div className="border border-espresso/22 p-2 sm:p-3 bg-cream/60 max-w-2xl mx-auto shadow-[0_28px_60px_-38px_rgba(36,22,18,0.4)]">
          <div className="bg-cream border border-espresso/15 p-7 sm:p-12 text-center space-y-7">
            {/* Live Status Pill */}
            {activeEntry.status === "NOTIFIED" ? (
              <div className="inline-flex items-center gap-2 bg-olive text-cream px-5 py-2 text-[10px] uppercase tracking-[0.28em] animate-pulse">
                <BellRing className="w-3.5 h-3.5" />
                Table Ready — Please Head to the Host Desk
              </div>
            ) : activeEntry.status === "SEATED" ? (
              <div className="inline-flex items-center gap-2 bg-espresso text-champagne px-5 py-2 text-[10px] uppercase tracking-[0.28em]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Seated · Enjoy Your Dining Experience
              </div>
            ) : activeEntry.status === "WAITING" ? (
              <div className="inline-flex items-center gap-2 bg-blush-soft text-terracotta px-5 py-2 text-[10px] uppercase tracking-[0.28em] font-medium">
                <Clock className="w-3.5 h-3.5" />
                In Live Queue · Auto-Updating
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 border border-espresso/20 text-taupe px-5 py-2 text-[10px] uppercase tracking-[0.28em]">
                Status: {activeEntry.status}
              </div>
            )}

            {/* Giant Queue Number */}
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.32em] text-taupe">
                Your Queue Number ({activeEntry.queueCode})
              </p>
              <p className="font-display text-7xl sm:text-8xl font-light text-burgundy leading-none">
                #{String(activeEntry.queueNumber).padStart(2, "0")}
              </p>
            </div>

            {/* Parties Ahead Message */}
            {activeEntry.status === "WAITING" && (
              <div className="bg-limestone border border-espresso/12 p-5 space-y-1.5">
                <p className="font-display text-2xl sm:text-3xl text-espresso">
                  {partiesAhead === 0
                    ? "You are next in line!"
                    : `${partiesAhead} ${partiesAhead === 1 ? "party" : "parties"} ahead of you`}
                </p>
                <p className="text-xs text-taupe font-light leading-relaxed max-w-md mx-auto">
                  We have saved your mobile number and will call you the moment your
                  table is ready. Estimated wait: ~{Math.max(5, partiesAhead * 10 || 10)} mins.
                </p>
              </div>
            )}

            {/* Ticket Details */}
            <div className="border-y border-espresso/12 py-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left text-xs">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                  Guest
                </p>
                <p className="font-medium text-espresso mt-0.5">{activeEntry.guestName}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                  Party Size
                </p>
                <p className="font-medium text-espresso mt-0.5">
                  {activeEntry.guests} {activeEntry.guests === 1 ? "Guest" : "Guests"}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                  Preference
                </p>
                <p className="font-medium text-espresso mt-0.5">
                  {activeEntry.seatingPreference}
                </p>
              </div>
            </div>

            {/* Helpful Actions While Waiting */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => fetchPassStatus(activeEntry.queueCode)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 border border-espresso/22 hover:border-espresso text-espresso text-[10px] uppercase tracking-[0.24em] px-5 py-3 transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                Refresh Status
              </button>

              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-burgundy hover:bg-terracotta text-cream text-[10px] uppercase tracking-[0.24em] px-6 py-3 transition"
              >
                Explore Menu While Waiting
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-taupe border-t border-espresso/10">
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `Hello ${brandName}, checking on my waitlist token #${String(activeEntry.queueNumber).padStart(2, "0")} (${activeEntry.queueCode}) under ${activeEntry.guestName}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-olive hover:underline pt-3"
              >
                Message Host on WhatsApp
              </a>

              <button
                type="button"
                onClick={handleResetPass}
                className="hover:text-terracotta pt-3"
              >
                Register Another Party
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT (5 Cols): Apple-Style Dark Charcoal Instruction Card */}
          <div className="lg:col-span-5 bg-[#1D1D1F] text-cream rounded-3xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-medium text-champagne">
                Door Walk-In Queue · {city}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                How our waiting list works.
              </h2>
              <p className="text-sm text-cream/75 font-normal leading-relaxed">
                No need to hover around the entrance. Check in from your phone, keep
                your queue number, and browse our menu while we prepare your table.
              </p>
            </div>

            <ol className="space-y-4 border-y border-cream/15 py-6 text-xs">
              <li className="flex items-start gap-3.5">
                <span className="font-display italic text-xl text-champagne leading-none">
                  01.
                </span>
                <div>
                  <p className="font-medium text-cream uppercase tracking-[0.18em] text-[10px]">
                    Enter Your Contact Details
                  </p>
                  <p className="text-cream/65 font-light mt-1">
                    Add your name, mobile number, and party size in 15 seconds.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="font-display italic text-xl text-champagne leading-none">
                  02.
                </span>
                <div>
                  <p className="font-medium text-cream uppercase tracking-[0.18em] text-[10px]">
                    Get Live Queue Number #{String(summary.nextQueueNumber).padStart(2, "0")}
                  </p>
                  <p className="text-cream/65 font-light mt-1">
                    Track how many parties are ahead of you in real time on this page.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="font-display italic text-xl text-champagne leading-none">
                  03.
                </span>
                <div>
                  <p className="font-medium text-cream uppercase tracking-[0.18em] text-[10px]">
                    We Call You When Table Arrives
                  </p>
                  <p className="text-cream/65 font-light mt-1">
                    Our host desk calls your number directly or pings you on WhatsApp.
                  </p>
                </div>
              </li>
            </ol>

            <div className="space-y-2 text-xs text-cream/70 font-light">
              <p>{hours}</p>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-champagne hover:text-cream transition"
              >
                <Phone className="w-3.5 h-3.5" />
                Host Desk: {phone}
              </a>
            </div>
          </div>

          {/* RIGHT (7 Cols): Apple-Style Rounded Check-In Card */}
          <div className="lg:col-span-7 bg-cream rounded-3xl border border-black/[0.06] p-7 sm:p-11 space-y-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div>
              <p className="text-xs font-medium text-terracotta mb-1">
                Instant Door Check-In · Next Token #{String(summary.nextQueueNumber).padStart(2, "0")}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-espresso">
                Join the Waiting List
              </h2>
            </div>

            <form onSubmit={handleJoin} className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-taupe mb-3">
                  <Users className="w-4 h-4 text-terracotta" />
                  Number of Guests
                </label>
                <div className="flex flex-wrap gap-2">
                  {PARTY_SIZES.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setGuests(n)}
                      className={`w-12 h-11 rounded-xl text-sm font-medium border transition ${
                        guests === n
                          ? "bg-espresso text-cream border-espresso"
                          : "bg-limestone text-espresso border-transparent hover:border-espresso/25"
                      }`}
                    >
                      {n === 10 ? "10+" : n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-taupe mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-limestone rounded-xl border border-transparent px-4 py-3 text-[15px] focus:outline-none focus:border-espresso/30 focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-taupe mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full bg-limestone rounded-xl border border-transparent px-4 py-3 text-[15px] focus:outline-none focus:border-espresso/30 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-taupe mb-2.5">
                  Seating Preference
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {SEATING_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSeatingPreference(opt)}
                      className={`py-3 px-4 rounded-xl text-sm text-left border transition ${
                        seatingPreference === opt
                          ? "border-espresso bg-espresso/5 text-espresso font-medium"
                          : "border-transparent bg-limestone text-taupe hover:text-espresso"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-taupe mb-1.5">
                  Optional Note (Jain / Highchair / Coffee First)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional preferences..."
                  className="w-full bg-limestone rounded-xl border border-transparent px-4 py-3 text-[15px] focus:outline-none focus:border-espresso/30 focus:bg-white transition"
                />
              </div>

              {error && (
                <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-espresso hover:bg-terracotta disabled:opacity-50 text-cream py-4 rounded-full text-sm font-medium transition"
              >
                {submitting
                  ? "Assigning Queue Number..."
                  : `Join Waitlist · Get Queue #${String(summary.nextQueueNumber).padStart(2, "0")}`}
              </button>
            </form>

            {/* Existing Token Lookup */}
            <form
              onSubmit={handleLookupSubmit}
              className="pt-5 border-t border-espresso/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                Already joined at the door?
              </span>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-taupe absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    placeholder="Enter WL-xxxxx"
                    className="bg-limestone border border-espresso/18 pl-8 pr-3 py-1.5 text-xs w-40 focus:outline-none focus:border-terracotta"
                  />
                </div>
                <button
                  type="submit"
                  className="border border-espresso/25 hover:bg-espresso hover:text-cream text-espresso text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 transition"
                >
                  Check Status
                </button>
              </div>
            </form>
            {lookupError && <p className="text-xs text-terracotta">{lookupError}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

