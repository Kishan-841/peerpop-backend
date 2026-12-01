"use client";

import { ChevronDown, MapPin, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { CITIES, LANGUAGES, NICHES, SKILLS, labelFor, type Niche } from "@/lib/catalog";
import { FOLLOWER_BUCKETS, toQueryString, type SearchFilters } from "@/lib/search/params";
import { Dropdown } from "./dropdown";
import { ChipGroup } from "./ui";

/**
 * The filter bar on the Creators page: one row of pills (City, Niche, Followers, Open to collab)
 * that apply as soon as you pick, plus "More" for the rarely used ones (skills, language, sort).
 * The pills are real <select>s, so phones show their own picker.
 */
export function CreatorFilters({ filters }: { filters: SearchFilters }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const go = (overrides: Partial<SearchFilters>) =>
    startTransition(() => router.push(`/creators${toQueryString(filters, { ...overrides, page: 1 })}`, { scroll: false }));

  const more = filters.skills.length + filters.langs.length + (filters.verified ? 1 : 0) + (filters.sort !== "audience" ? 1 : 0);
  const any = !!(filters.city || filters.followers || filters.collab || filters.niches.length || more);
  const nicheLabel =
    filters.niches.length === 1 ? labelFor(NICHES, filters.niches[0]) : filters.niches.length > 1 ? `${filters.niches.length} niches` : null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${pending ? "opacity-60" : ""}`}>
      <SelectPill
        label="City"
        icon={<MapPin size={14} />}
        value={filters.city ?? ""}
        shown={filters.city ? labelFor(CITIES, filters.city) : null}
        onChange={(v) => go({ city: v || null })}
      >
        <option value="">Any city</option>
        {CITIES.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </SelectPill>
      <SelectPill
        label="Niche"
        value={filters.niches.length === 1 ? filters.niches[0] : ""}
        shown={nicheLabel}
        onChange={(v) => go({ niches: v ? [v as Niche] : [] })}
      >
        <option value="">Any niche</option>
        {NICHES.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </SelectPill>
      <SelectPill
        label="Followers"
        value={filters.followers ?? ""}
        shown={filters.followers ? FOLLOWER_BUCKETS.find(([b]) => b === filters.followers)![1] : null}
        onChange={(v) => go({ followers: (v || null) as SearchFilters["followers"] })}
      >
        <option value="">Any size</option>
        {FOLLOWER_BUCKETS.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </SelectPill>
      <button type="button" onClick={() => go({ collab: !filters.collab })} className={pill(filters.collab)} aria-pressed={filters.collab}>
        Open to collab
      </button>

      <Dropdown
        className="shrink-0"
        summaryClassName={`${pill(more > 0)} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
        summary={
          <>
            <SlidersHorizontal size={14} /> More
            {more > 0 && <span className="ml-0.5 rounded-full bg-brand px-1.5 text-[11px] leading-[18px] text-ink">{more}</span>}
          </>
        }
      >
        {/* Bottom sheet on phones, small panel on bigger screens. */}
        <button
          type="button"
          aria-label="Close filters"
          onClick={(e) => ((e.currentTarget.closest("details") as HTMLDetailsElement).open = false)}
          className="fixed inset-0 z-50 bg-black/30 sm:hidden"
        />
        <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-card px-5 pt-5 shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:mt-2 sm:max-h-[70vh] sm:w-[400px] sm:rounded-2xl sm:border sm:border-line">
          <MoreFilters filters={filters} />
        </div>
      </Dropdown>

      {any && (
        <Link href={`/creators${toQueryString({ ...EMPTY, q: filters.q })}`} className="flex h-9 shrink-0 items-center gap-1 px-2 text-sm font-semibold text-muted hover:text-ink">
          <X size={14} /> Clear
        </Link>
      )}
    </div>
  );
}

const EMPTY: SearchFilters = {
  q: null,
  city: null,
  niches: [],
  skills: [],
  langs: [],
  followers: null,
  collab: false,
  verified: false,
  sort: "audience",
  page: 1,
};

function pill(on: boolean) {
  return `relative flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold whitespace-nowrap transition ${
    on ? "border-ink bg-ink text-white" : "border-line bg-card text-ink hover:bg-sunken"
  }`;
}

function SelectPill({
  label,
  icon,
  value,
  shown,
  onChange,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  value: string;
  shown: string | null;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className={pill(!!shown)}>
      {icon}
      {shown ?? label}
      <ChevronDown size={14} className="opacity-60" />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 cursor-pointer appearance-none opacity-0"
      >
        {children}
      </select>
    </label>
  );
}

function MoreFilters({ filters }: { filters: SearchFilters }) {
  return (
    <form method="get" action="/creators" className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-base font-bold">More filters</p>
        <button
          type="button"
          aria-label="Close"
          onClick={(e) => ((e.currentTarget.closest("details") as HTMLDetailsElement).open = false)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-sunken"
        >
          <X size={18} />
        </button>
      </div>
      {/* Keep what's already picked in the bar. */}
      {filters.q && <input type="hidden" name="q" value={filters.q} />}
      {filters.city && <input type="hidden" name="city" value={filters.city} />}
      {filters.niches.length > 0 && <input type="hidden" name="niche" value={filters.niches.join(",")} />}
      {filters.followers && <input type="hidden" name="followers" value={filters.followers} />}
      {filters.collab && <input type="hidden" name="collab" value="1" />}
      <ChipGroup label="Skills" name="skill" options={SKILLS} selected={filters.skills} />
      <ChipGroup label="Language" name="lang" options={LANGUAGES} selected={filters.langs} />
      <label className="flex items-center gap-3 rounded-xl bg-sunken p-3 text-sm font-medium">
        <input type="checkbox" name="verified" value="1" defaultChecked={filters.verified} className="h-[18px] w-[18px] accent-[var(--brand)]" />
        Only verified YouTube channels
      </label>
      <label className="label flex flex-col gap-1.5">
        Sort by
        <select name="sort" defaultValue={filters.sort} className="input h-10 text-sm">
          <option value="audience">Biggest audience</option>
          <option value="views">Most views</option>
        </select>
      </label>
      <div className="sticky bottom-0 -mx-5 border-t border-line bg-card px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)]">
        <button type="submit" className="btn-dark w-full">
          Show creators
        </button>
      </div>
    </form>
  );
}
