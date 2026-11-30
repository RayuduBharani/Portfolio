"use client";
/* eslint-disable @next/next/no-img-element -- previews come from api.microlink.io, so plain <img> as in the source */
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

import { encode } from "qss";
import React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

import { cn } from "@/lib/utils";

type LinkPreviewProps = {
  children: React.ReactNode;
  url: string;
  className?: string;
  width?: number;
  height?: number;
  quality?: number;
  layout?: string;
  /** Portfolio addition: lets external links keep opening in a new tab. */
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  "aria-label"?: string;
  /**
   * Portfolio addition: render the real website in a scaled-down iframe instead of a
   * screenshot. Only for sites that allow framing (no X-Frame-Options / frame-ancestors).
   */
  live?: boolean;
  /** Portfolio addition: custom content for the card (used for social profiles). */
  card?: React.ReactNode;
} & (
  | { isStatic: true; imageSrc: string }
  | { isStatic?: false; imageSrc?: never }
);

export const LinkPreview = ({
  children,
  url,
  className,
  width = 200,
  height = 125,
  isStatic = false,
  imageSrc = "",
  target,
  rel,
  "aria-label": ariaLabel,
  live = false,
  card,
}: LinkPreviewProps) => {
  let src;
  if (!isStatic) {
    const params = encode({
      url,
      screenshot: true,
      meta: false,
      embed: "screenshot.url",
      colorScheme: "dark",
      "viewport.isMobile": true,
      "viewport.deviceScaleFactor": 1,
      "viewport.width": width * 3,
      "viewport.height": height * 3,
    });
    src = `https://api.microlink.io/?${params}`;
  } else {
    src = imageSrc;
  }

  const [isOpen, setOpen] = React.useState(false);
  const [frameLoaded, setFrameLoaded] = React.useState(false);

  const [isMounted, setIsMounted] = React.useState(false);

  // Portfolio addition: microlink's free tier is rate limited (50/day per IP).
  // If the screenshot fails, show the site name instead of a broken image.
  const [failed, setFailed] = React.useState(false);
  const host = React.useMemo(() => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }, [url]);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);

  const translateX = useSpring(x, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const targetRect = (event.target as HTMLElement).getBoundingClientRect();
    const eventOffsetX = event.clientX - targetRect.left;
    const offsetFromCenter = (eventOffsetX - targetRect.width / 2) / 2; // Reduce the effect to make it subtle
    x.set(offsetFromCenter);
  };

  return (
    <>
      {isMounted && !card && !live ? (
        // <span>, not <div>: LinkPreview is used inside <p>, where a <div> is invalid HTML
        <span className="hidden">
          <img
            src={src}
            width={width}
            height={height}
            alt="hidden image"
            onError={() => setFailed(true)}
          />
        </span>
      ) : null}

      <HoverCardPrimitive.Root
        openDelay={50}
        closeDelay={100}
        onOpenChange={(open) => {
          setOpen(open);
          if (!open) setFrameLoaded(false);
        }}
      >
        <HoverCardPrimitive.Trigger
          onMouseMove={handleMouseMove}
          className={cn("text-black dark:text-white", className)}
          href={url}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
        >
          {children}
        </HoverCardPrimitive.Trigger>

        <HoverCardPrimitive.Content
          className="[transform-origin:var(--radix-hover-card-content-transform-origin)]"
          side="top"
          align="center"
          sideOffset={10}
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                className="shadow-xl rounded-xl"
                style={{
                  x: translateX,
                }}
              >
                <a
                  href={url}
                  target={target}
                  rel={rel}
                  className="block p-1 bg-white border-2 border-transparent shadow rounded-xl hover:border-neutral-200 dark:hover:border-neutral-800"
                  style={{ fontSize: 0 }}
                >
                  {card ? (
                    <span className="block" style={{ fontSize: 14 }}>{card}</span>
                  ) : live ? (
                    <LiveFrame
                      url={url}
                      placeholder={isStatic ? imageSrc : undefined}
                      loaded={frameLoaded}
                      onLoad={() => setFrameLoaded(true)}
                    />
                  ) : failed ? (
                    <span
                      className="flex flex-col items-center justify-center gap-1 rounded-lg bg-neutral-100 px-3 text-center"
                      style={{ width, height }}
                    >
                      <span className="text-sm font-semibold text-neutral-900">{host}</span>
                      <span className="text-xs text-neutral-500">Open link</span>
                    </span>
                  ) : (
                    <img
                      src={isStatic ? imageSrc : src}
                      width={width}
                      height={height}
                      className="rounded-lg object-cover object-top"
                      style={{ width, height }}
                      alt="preview image"
                      onError={() => setFailed(true)}
                    />
                  )}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Root>
    </>
  );
};

// Live preview: the site renders at desktop size (1280x800) and is scaled down to fit the
// card. It only mounts while the card is open, so nothing loads until someone hovers.
const FRAME_W = 1280;
const FRAME_H = 800;
const CARD_W = 320;
const SCALE = CARD_W / FRAME_W;

function LiveFrame({
  url,
  placeholder,
  loaded,
  onLoad,
}: {
  url: string;
  placeholder?: string;
  loaded: boolean;
  onLoad: () => void;
}) {
  return (
    <span
      className="relative block overflow-hidden rounded-lg bg-neutral-100"
      style={{ width: CARD_W, height: FRAME_H * SCALE }}
    >
      {placeholder ? (
        <img
          src={placeholder}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : null}
      <iframe
        src={url}
        title={`Live preview of ${url}`}
        tabIndex={-1}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        onLoad={onLoad}
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-300"
        style={{
          width: FRAME_W,
          height: FRAME_H,
          transform: `scale(${SCALE})`,
          opacity: loaded ? 1 : 0,
        }}
      />
      <span className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
        <span className="size-1.5 rounded-full bg-[#22c55e]" />
        Live
      </span>
    </span>
  );
}
