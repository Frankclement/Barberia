import { business } from "@/lib/data";

/** Logotipo: monograma en rombo + wordmark. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden>
        <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M15 25.5v-11l10 11v-11" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">{business.name}</span>
        {!compact && <span className="logo__tag">{business.tagline}</span>}
      </span>
    </span>
  );
}
