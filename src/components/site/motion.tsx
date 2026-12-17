// Scroll effects: parallax, reveal-on-scroll and count-up. Everything starts from the
// server-rendered final state and only animates in the browser, and nothing moves for
// visitors who prefer reduced motion.
import { useEffect, useRef, type ReactNode } from "react";

type Listener = () => void;
const listeners = new Set<Listener>();
let frame = 0;

function flush() {
  frame = 0;
  listeners.forEach((fn) => fn());
}

function schedule() {
  if (frame === 0) frame = requestAnimationFrame(flush);
}

/** Runs `fn` once now and then at most once per frame while the page scrolls or resizes. */
export function onScrollFrame(fn: Listener) {
  if (listeners.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  listeners.add(fn);
  fn();
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** How far (in px) a layer should shift for a frame at this position; 0 when centred. */
export function parallaxOffset(
  frameTop: number,
  frameHeight: number,
  viewportHeight: number,
  strength: number,
) {
  const centre = frameTop + frameHeight / 2;
  const progress = (centre - viewportHeight / 2) / (viewportHeight / 2 + frameHeight / 2);
  const clamped = Math.max(-1, Math.min(1, progress));
  return -clamped * strength;
}

function useParallax(strength: number, scale: number) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const frameEl = frameRef.current;
    const layer = layerRef.current;
    if (!frameEl || !layer || prefersReducedMotion()) return;
    return onScrollFrame(() => {
      const rect = frameEl.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const y = parallaxOffset(rect.top, rect.height, window.innerHeight, strength);
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale})`;
    });
  }, [strength, scale]);

  return { frameRef, layerRef };
}

/** A photo that drifts inside its frame as the page scrolls. */
export function ParallaxImage({
  src,
  alt,
  width,
  height,
  className,
  imgClassName = "",
  strength = 28,
  scale = 1.16,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  imgClassName?: string;
  strength?: number;
  /** Zoom that hides the frame's edge while the photo drifts: raise it with strength. */
  scale?: number;
  priority?: boolean;
}) {
  const { frameRef, layerRef } = useParallax(strength, scale);
  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`}>
      <img
        ref={(el) => {
          layerRef.current = el;
        }}
        src={src}
        alt={alt}
        width={width}
        height={height}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        style={{ transform: `scale(${scale})` }}
        className={`photo-drift h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/** A decorative layer that moves at its own speed behind the content. */
export function ParallaxLayer({
  className,
  paint,
  strength,
}: {
  /** Position and size. */
  className: string;
  /** Colour, blur and opacity of the moving shape. */
  paint: string;
  strength: number;
}) {
  const { frameRef, layerRef } = useParallax(strength, 1);
  return (
    <div ref={frameRef} aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div
        ref={(el) => {
          layerRef.current = el;
        }}
        className={`h-full w-full rounded-full will-change-transform ${paint}`}
      />
    </div>
  );
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    // Already on screen when the page loads: leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.style.opacity = "0";
    el.style.transform = "translate3d(0, 60px, 0)";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        el.style.transition = `opacity 700ms ease-out ${delay}ms, transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms`;
        el.style.opacity = "1";
        el.style.transform = "none";
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Splits "4500+" into its number and the text around it. */
export function splitCount(value: string) {
  const match = /^(\D*)(\d+)(.*)$/.exec(value);
  if (!match) return null;
  return { prefix: match[1] ?? "", target: Number(match[2]), suffix: match[3] ?? "" };
}

/** Counts up to its number the first time it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parts = splitCount(value);
    if (!el || !parts || prefersReducedMotion()) return;
    let raf = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${parts.prefix}${Math.round(parts.target * eased)}${parts.suffix}`;
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}

/** Leans its content slightly toward the mouse pointer; still on touch and reduced motion. */
export function Tilt({
  children,
  className = "",
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const innerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={className}
      style={{ perspective: "900px" }}
      onPointerMove={(e) => {
        const inner = innerRef.current;
        if (!inner || e.pointerType !== "mouse" || prefersReducedMotion()) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        inner.style.transform = `rotateX(${(-y * max * 2).toFixed(2)}deg) rotateY(${(x * max * 2).toFixed(2)}deg) scale(1.02)`;
      }}
      onPointerLeave={() => {
        if (innerRef.current) innerRef.current.style.transform = "";
      }}
    >
      <div
        ref={innerRef}
        className="flex h-full w-full transition-transform duration-200 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
