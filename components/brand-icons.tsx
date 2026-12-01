// lucide-react has no brand icons, so the Instagram and YouTube logos are drawn here.

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * The YouTube logo. `color` draws the official full-colour icon (red #FF0000 with a white play button),
 * for white backgrounds; otherwise it's one colour with the play button cut out.
 */
export function YouTubeIcon({ size = 16, color = false }: { size?: number; color?: boolean }) {
  const shape =
    "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81Z";
  const play = "M9.55 15.57V8.43L15.82 12l-6.27 3.57Z";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {color ? (
        <>
          <path d={shape} fill="#FF0000" />
          <path d={play} fill="#FFFFFF" />
        </>
      ) : (
        <path fillRule="evenodd" d={`${shape}${play}`} />
      )}
    </svg>
  );
}

/** Peerpop's collab icon: two audiences overlapping, the shared part filled ("Ek reel. Do audience"). */
export function CollabIcon({ size = 20, strokeWidth = 2, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden>
      <path d="M12 6.52A6.5 6.5 0 0 1 12 17.48A6.5 6.5 0 0 1 12 6.52Z" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="12" r="6.5" />
      <circle cx="15.5" cy="12" r="6.5" />
    </svg>
  );
}
