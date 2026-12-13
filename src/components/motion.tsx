/**
 * Wavy Ceylon motion system (built on the `motion` package).
 *
 * One calm easing curve and a small set of primitives keep movement
 * consistent site-wide. Reduced-motion users get opacity-only fades
 * (MotionConfig reducedMotion="user" in App.tsx), and pointer effects are
 * skipped on touch devices.
 */
import { PointerEvent, ReactNode, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from 'motion/react';

export const EASE_CALM = [0.22, 1, 0.36, 1] as const;

const VIEWPORT = { once: true, amount: 0.18 } as const;

/** Fade + rise into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE_CALM, delay }}
    >
      {children}
    </motion.div>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_CALM } },
};

/** Parent for staggered children: wrap each item in <StaggerItem>. */
export function Stagger({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol';
}) {
  const Component = as === 'ul' ? motion.ul : as === 'ol' ? motion.ol : motion.div;
  return (
    <Component className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Component = as === 'li' ? motion.li : motion.div;
  return (
    <Component className={className} variants={staggerChild}>
      {children}
    </Component>
  );
}

/** Image mask reveal: the frame opens from the centre as it scrolls in. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(10% 8% 10% 8%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, ease: EASE_CALM }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle scroll parallax for a background image. The child should fill the
 * frame; it is scaled slightly so the movement never shows an edge.
 */
export function Parallax({
  children,
  className,
  strength = 8,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div style={reduce ? undefined : { y, scale: 1 + strength / 50 }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Gentle 3D tilt that follows the pointer (mouse/pen only). */
export function TiltCard({ children, className, max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18 });

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={`[perspective:1100px] ${className ?? ''}`} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Headline whose words rise into place one after another. */
export function SplitHeadline({
  text,
  className,
  as = 'h1',
  delay = 0.15,
  animateOnMount = true,
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
  delay?: number;
  animateOnMount?: boolean;
}) {
  const Tag = as === 'h2' ? motion.h2 : motion.h1;
  const lines = text.split('\n');
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT };
  let wordIndex = 0;

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
      aria-label={text.replace(/\n/g, ' ')}
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block" aria-hidden="true">
          {line.split(' ').map((word) => {
            const key = `${word}-${wordIndex++}`;
            return (
              <span key={key} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: '105%', opacity: 0 },
                    show: { y: '0%', opacity: 1, transition: { duration: 1, ease: EASE_CALM } },
                  }}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** Soft blurred shape that floats slowly (decorative). */
export function FloatingShape({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute rounded-full blur-3xl animate-float-soft ${className ?? ''}`} />;
}
