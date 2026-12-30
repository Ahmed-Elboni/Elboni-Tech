"use client";

import * as React from "react";

/**
 * ElBoni Tech — Inline SVG Logo
 * Combines code brackets `</>` with the "ElBoni Tech" wordmark.
 * The badge uses a royal-purple→cyan gradient stroke with a dynamic glow on hover.
 */
export function Logo({
  className = "",
  showText = true,
  size = 40,
}: {
  className?: string;
  showText?: boolean;
  size?: number;
}) {
  const gid = React.useId();
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span
        className="logo-glow relative inline-flex shrink-0 items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`eb-${gid}`}
              x1="2"
              y1="2"
              x2="42"
              y2="42"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7C3AED" />
              <stop offset="1" stopColor="#00F0FF" />
            </linearGradient>
            <linearGradient
              id={`eb-fill-${gid}`}
              x1="2"
              y1="2"
              x2="42"
              y2="42"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7C3AED" stopOpacity="0.16" />
              <stop offset="1" stopColor="#00F0FF" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Rounded badge */}
          <rect
            x="2"
            y="2"
            width="40"
            height="40"
            rx="11"
            fill={`url(#eb-fill-${gid})`}
            stroke={`url(#eb-${gid})`}
            strokeWidth="1.6"
          />

          {/* Left bracket < */}
          <path
            d="M17 15.5 L10.5 22 L17 28.5"
            stroke={`url(#eb-${gid})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Slash / */}
          <path
            d="M26 13 L18 31"
            stroke="#00F0FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Right bracket > */}
          <path
            d="M27 15.5 L33.5 22 L27 28.5"
            stroke={`url(#eb-${gid})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {showText && (
        <span className="flex flex-col leading-none">
          <span className="text-base font-extrabold tracking-tight text-foreground">
            ElBoni
            <span className="text-gradient-brand"> Tech</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] font-medium text-muted-foreground">
            {"</>"} WP &amp; WooCommerce
          </span>
        </span>
      )}
    </span>
  );
}
