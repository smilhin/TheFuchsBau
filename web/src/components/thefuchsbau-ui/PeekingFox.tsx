import type { ReactNode } from 'react'

const foxStyles = `
@keyframes fox-rise {
  0%   { transform: translateY(105%); animation-timing-function: cubic-bezier(0.16, 0.84, 0.3, 1); }
  20%  { transform: translateY(0); }
  66%  { transform: translateY(0);    animation-timing-function: cubic-bezier(0.5, 0, 0.25, 1); }
  90%  { transform: translateY(36%); }
  100% { transform: translateY(36%); }
}
@keyframes fox-tilt {
  0%, 20% { transform: rotate(0deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  32%, 44% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  56%, 64% { transform: rotate(4deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  78%, 100% { transform: rotate(0deg); }
}
@keyframes fox-ear-l {
  0%, 33%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  36%      { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  40%      { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  52%, 57% { transform: rotate(0deg); animation-timing-function: ease-out; }
  60%      { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  65%, 100% { transform: rotate(0deg); }
}
@keyframes fox-ear-r {
  0%, 37%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  40%      { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  52%, 100% { transform: rotate(0deg); }
}
@keyframes fox-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  94%           { transform: scaleY(0.08); }
}
.fox-rise {
  animation: fox-rise 8s linear 0.6s both;
}
.fox-head {
  transform-box: view-box;
  transform-origin: 100px 140px;
  animation: fox-tilt 8s linear 0.6s both;
}
.fox-ear-l, .fox-ear-r {
  transform-box: fill-box;
  transform-origin: 50% 100%;
}
.fox-ear-l { animation: fox-ear-l 8s linear 0.6s both; }
.fox-ear-r { animation: fox-ear-r 8s linear 0.6s both; }
.fox-blink {
  transform-box: fill-box;
  transform-origin: center;
  animation: fox-blink 5.5s ease-in-out 9s infinite;
}
@media (prefers-reduced-motion: reduce) {
  .fox-rise { animation: none; transform: translateY(36%); }
  .fox-head, .fox-ear-l, .fox-ear-r, .fox-blink { animation: none; }
}
`

/**
 * The brand fox. It rises from behind the header's divider line, tilts its head
 * while its ears wiggle, then settles with only the ears and eyes showing.
 */
export function PeekingFox(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-px right-2 h-16 w-22 overflow-hidden border-b border-border sm:right-8 sm:h-24 sm:w-32"
    >
      <style>{foxStyles}</style>
      <div className="fox-rise h-full w-full">
        <svg className="h-full w-full overflow-visible" viewBox="0 0 200 150">
          <defs>
            <g id="fox-ear-shape">
              <path
                className="fill-primary"
                d="M36 78 C27 52 29 24 41 5 C44 2 48 3 51 5 C70 15 88 30 98 46 Z"
              />
              <path
                className="fill-accent"
                d="M46 66 C41 48 42 30 47 17 C61 25 74 36 83 49 Z"
              />
            </g>
          </defs>

          {/* neck and chest run well below the viewBox so they stay hidden behind the card */}
          <path className="fill-primary" d="M52 122 H148 L166 200 H34 Z" />
          <path className="fill-foreground" d="M82 130 H118 L132 200 H68 Z" />

          <g className="fox-head">
            <g className="fox-ear-l">
              <use href="#fox-ear-shape" />
            </g>
            <g className="fox-ear-r">
              <g transform="translate(200 0) scale(-1 1)">
                <use href="#fox-ear-shape" />
              </g>
            </g>

            {/* cheek ruffs */}
            <path
              className="fill-primary"
              d="M32 82 Q8 90 2 114 Q22 112 38 126 Z"
            />
            <path
              className="fill-primary"
              d="M168 82 Q192 90 198 114 Q178 112 162 126 Z"
            />

            {/* head */}
            <path
              className="fill-primary"
              d="M100 34 C146 34 176 62 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 C24 62 54 34 100 34 Z"
            />
            {/* darker brow and forehead */}
            <path
              className="fill-accent"
              opacity="0.4"
              d="M100 34 C146 34 176 62 176 96 C158 74 130 66 100 66 C70 66 42 74 24 96 C24 62 54 34 100 34 Z"
            />
            {/* white lower face */}
            <path
              className="fill-foreground"
              d="M24 96 C46 98 66 106 80 118 C88 124 94 125 100 125 C106 125 112 124 120 118 C134 106 154 98 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 Z"
            />
            {/* blush */}
            <ellipse
              className="fill-destructive"
              cx="52"
              cy="108"
              opacity="0.22"
              rx="10"
              ry="5"
            />
            <ellipse
              className="fill-destructive"
              cx="148"
              cy="108"
              opacity="0.22"
              rx="10"
              ry="5"
            />

            {/* nose and mouth */}
            <path
              className="fill-background"
              d="M91 117 Q100 113 109 117 Q106 127 100 130 Q94 127 91 117 Z"
            />
            <ellipse
              className="fill-foreground"
              cx="96.5"
              cy="117.5"
              opacity="0.35"
              rx="3"
              ry="1.2"
            />
            <path
              className="fill-none stroke-background"
              d="M100 130 V134 M100 134 Q94 141 87 136 M100 134 Q106 141 113 136"
              strokeLinecap="round"
              strokeWidth="2"
            />

            {/* left eye */}
            <g>
              <ellipse
                className="fox-blink fill-background"
                cx="70"
                cy="86"
                rx="8.5"
                ry="10"
              />
              <circle className="fill-foreground" cx="73" cy="82" r="3" />
              <circle
                className="fill-foreground"
                cx="67"
                cy="91"
                opacity="0.7"
                r="1.5"
              />
            </g>
            {/* right eye */}
            <g>
              <ellipse
                className="fox-blink fill-background"
                cx="130"
                cy="86"
                rx="8.5"
                ry="10"
              />
              <circle className="fill-foreground" cx="133" cy="82" r="3" />
              <circle
                className="fill-foreground"
                cx="127"
                cy="91"
                opacity="0.7"
                r="1.5"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}
