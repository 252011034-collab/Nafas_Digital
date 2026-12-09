"use client";

import { useEffect } from "react";

export type BadgeTone = "success" | "warning" | "danger" | "neutral" | "muted" | "info";

const TONE_CLASS: Record<BadgeTone, string> = {
  success: "bg-accent text-on-accent",
  warning: "bg-primary-container text-on-primary-container",
  danger: "bg-error/10 text-error",
  neutral: "bg-surface-container text-on-surface",
  muted: "bg-surface-container-high text-on-surface-variant",
  info: "bg-primary text-on-primary",
};

export function statusTone(status: string): BadgeTone {
  switch (status) {
    case "Sehat":
    case "Lunas":
      return "success";
    case "Menunggu Verifikasi":
    case "Menunggu Penanaman":
      return "warning";
    case "Ditolak":
    case "Mati / Perlu Ganti":
      return "danger";
    case "Butuh Perawatan":
      return "muted";
    default:
      return "neutral";
  }
}

export function Badge({
  children,
  tone = "neutral",
  icon,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  icon?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-label text-label-sm whitespace-nowrap ${TONE_CLASS[tone]}`}
    >
      {icon ? (
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}

export function SectionHeading({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h2 className="font-headline text-title-lg text-on-surface">{title}</h2>
        {subtitle ? (
          <p className="font-body text-label-sm text-on-surface-variant mt-0.5">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function Feedback({
  message,
  tone = "success",
}: {
  message: string;
  tone?: "success" | "error";
}) {
  if (!message) return null;
  const classes =
    tone === "error"
      ? "bg-error/10 text-error border-error/30"
      : "bg-accent-soft text-on-accent-soft border-accent/30";
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-md border px-4 py-2.5 font-body text-label-sm flex items-start gap-2 ${classes}`}
    >
      <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
        {tone === "error" ? "error" : "check_circle"}
      </span>
      <span>{message}</span>
    </div>
  );
}

export function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: string;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm text-on-surface-variant">{label}</span>
        <span className="w-9 h-9 rounded-md bg-surface-container text-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {icon}
          </span>
        </span>
      </div>
      <p className="font-headline text-headline-md text-on-surface tabular-nums">{value}</p>
      {hint ? <p className="font-body text-label-sm text-on-surface-variant">{hint}</p> : null}
    </article>
  );
}

export function LoadingState({ label = "Memuat data…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16">
      <span
        className="inline-block w-5 h-5 rounded-full border-2 border-outline-variant border-t-primary animate-spin"
        aria-hidden="true"
      />
      <span className="font-body text-body-md text-on-surface-variant">{label}</span>
    </div>
  );
}

export function EmptyState({
  icon = "inbox",
  title,
  description,
}: {
  icon?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-outline-variant/70 bg-surface-container-low px-4 py-10 text-center">
      <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
        {icon}
      </span>
      <p className="font-headline text-title-md text-on-surface mt-2">{title}</p>
      {description ? (
        <p className="font-body text-label-sm text-on-surface-variant mt-1">{description}</p>
      ) : null}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 px-4 py-6 overflow-y-auto"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`mx-auto my-4 w-full ${wide ? "max-w-3xl" : "max-w-xl"} rounded-xl bg-surface-container-lowest border border-outline-variant/50 shadow-lg`}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-outline-variant/40">
          <h3 className="font-headline text-title-lg text-on-surface">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer ? (
          <div className="px-5 py-4 border-t border-outline-variant/40 flex flex-wrap justify-end gap-2">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
