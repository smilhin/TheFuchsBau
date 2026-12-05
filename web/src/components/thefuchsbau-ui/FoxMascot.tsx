import type React from 'react'

interface FoxMascotProps {
  className?: string
  size?: number
}

export const FoxMascot: React.FC<FoxMascotProps> = ({
  className = '',
  size = 180,
}) => {
  return (
    <div
      className={`fox-mascot-wrapper inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="Animated Fox Mascot"
    >
      <style>{`
        @keyframes fox-head-poise {
          0%, 100% {
            transform: rotate(0deg) translateY(0px);
          }
          50% {
            transform: rotate(-2.2deg) translateY(-1px);
          }
        }

        @keyframes fox-ear-left {
          0%, 78%, 100% {
            transform: rotate(0deg);
          }
          83% {
            transform: rotate(-7deg);
          }
          88% {
            transform: rotate(1.5deg);
          }
          93% {
            transform: rotate(-4deg);
          }
        }

        @keyframes fox-ear-right {
          0%, 36%, 100% {
            transform: rotate(0deg);
          }
          41% {
            transform: rotate(6deg);
          }
          46% {
            transform: rotate(-1.5deg);
          }
          51% {
            transform: rotate(3.5deg);
          }
        }

        @keyframes fox-tail-sway {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(-2.8deg);
          }
        }

        @keyframes fox-breath {
          0%, 100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(1.015);
          }
        }

        @keyframes fox-blink {
          0%, 70%, 100% {
            transform: scaleY(1);
          }
          72% {
            transform: scaleY(0.08);
          }
          74% {
            transform: scaleY(1);
          }
          86% {
            transform: scaleY(0.08);
          }
          88% {
            transform: scaleY(1);
          }
        }

        .fox-head-group {
          transform-origin: 125px 86px;
          animation: fox-head-poise 5s ease-in-out infinite;
        }

        .fox-ear-left {
          transform-origin: 122px 56px;
          animation: fox-ear-left 6.5s ease-in-out infinite;
        }

        .fox-ear-right {
          transform-origin: 136px 57px;
          animation: fox-ear-right 5.8s ease-in-out infinite;
        }

        .fox-tail-group {
          transform-origin: 94px 164px;
          animation: fox-tail-sway 5.5s ease-in-out infinite;
        }

        .fox-body-group {
          transform-origin: 118px 176px;
          animation: fox-breath 5s ease-in-out infinite;
        }

        .fox-eye-group {
          transform-origin: 145.5px 59.5px;
          animation: fox-blink 6.8s ease-in-out infinite;
        }

        .fox-mascot-wrapper:hover .fox-head-group {
          animation-duration: 2.6s;
        }
        .fox-mascot-wrapper:hover .fox-ear-left,
        .fox-mascot-wrapper:hover .fox-ear-right {
          animation-duration: 2.8s;
        }
        .fox-mascot-wrapper:hover .fox-eye-group {
          animation-duration: 3.6s;
        }
      `}</style>

      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient
            id="foxTailGrad"
            x1="56"
            y1="22"
            x2="96"
            y2="176"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFE853" />
            <stop offset="35%" stopColor="#FF9A1F" />
            <stop offset="72%" stopColor="#F24333" />
            <stop offset="100%" stopColor="#C91D42" />
          </linearGradient>

          <linearGradient
            id="foxTailHighlight"
            x1="62"
            y1="22"
            x2="98"
            y2="130"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF394" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FFA726" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF5722" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="foxBodyGrad"
            x1="132"
            y1="45"
            x2="104"
            y2="178"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFB02E" />
            <stop offset="45%" stopColor="#FF6B1A" />
            <stop offset="85%" stopColor="#E62E4D" />
            <stop offset="100%" stopColor="#B8193B" />
          </linearGradient>

          <linearGradient
            id="foxShadowGrad"
            x1="115"
            y1="80"
            x2="138"
            y2="178"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E64A19" />
            <stop offset="100%" stopColor="#9C1432" />
          </linearGradient>

          <linearGradient
            id="foxCreamGrad"
            x1="142"
            y1="60"
            x2="135"
            y2="148"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF8DC" />
            <stop offset="60%" stopColor="#FFE5B4" />
            <stop offset="100%" stopColor="#FFBA66" />
          </linearGradient>

          <linearGradient
            id="foxHeadGrad"
            x1="118"
            y1="42"
            x2="167"
            y2="74"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFCE3E" />
            <stop offset="55%" stopColor="#FF851B" />
            <stop offset="100%" stopColor="#EB3E36" />
          </linearGradient>

          <radialGradient id="foxAmbientGlow" cx="52%" cy="54%" r="46%">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#E62E4D" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="104" cy="106" r="84" fill="url(#foxAmbientGlow)" />

        <ellipse
          cx="108"
          cy="179"
          rx="52"
          ry="5.5"
          fill="#000000"
          fillOpacity="0.45"
        />
        <ellipse
          cx="108"
          cy="179"
          rx="36"
          ry="3"
          fill="#FF5E1A"
          fillOpacity="0.14"
        />

        <g className="fox-tail-group">
          <path
            d="M96 173C60 182 32 152 38 112C43 82 68 62 64 38C62 29 55 24 47 23C65 16 86 24 94 44C103 66 94 94 82 118C73 136 78 156 98 164L96 173Z"
            fill="url(#foxTailGrad)"
          />
          <path
            d="M47 23C65 16 86 24 94 44C101 62 94 86 85 107C88 83 88 57 78 41C70 29 59 25 47 23Z"
            fill="url(#foxTailHighlight)"
          />
        </g>

        <g className="fox-body-group">
          <path
            d="M132 114C139 133 142 155 145 173C147 175 150 175 151 177H140C137 160 133 140 126 121L132 114Z"
            fill="url(#foxShadowGrad)"
          />

          <path
            d="M123 71C119 88 109 102 97 115C85 128 84 152 94 168C98 174 104 177 112 177H128C129 174 126 172 121 171C116 170 113 167 114 162C122 153 125 138 123 124C132 138 136 157 138 176C139 178 142 178 145 178H147C147 175 144 174 142 172C140 153 139 130 137 110C144 97 144 83 138 71H123Z"
            fill="url(#foxBodyGrad)"
          />

          <path
            d="M107 128C97 136 96 155 106 166C113 161 118 150 117 139C116 132 112 127 107 128Z"
            fill="#FF9824"
            fillOpacity="0.35"
          />

          <path
            d="M136 74C146 84 149 102 137 120C135 106 134 90 134 74H136Z"
            fill="url(#foxCreamGrad)"
          />
        </g>

        <g className="fox-head-group">
          <g className="fox-ear-right">
            <path
              d="M133 59L143 32L147 59L133 59Z"
              fill="url(#foxShadowGrad)"
            />
          </g>

          <g className="fox-ear-left">
            <path d="M119 60L126 30L137 57L119 60Z" fill="url(#foxHeadGrad)" />
            <path
              d="M122 57L126 37L133 55L122 57Z"
              fill="#FFE066"
              fillOpacity="0.82"
            />
          </g>

          <path
            d="M116 64C116 55 126 51 138 54C147 56 157 60 166 63C158 66 147 67 136 67C127 67 123 70 121 74C117 72 116 68 116 64Z"
            fill="url(#foxHeadGrad)"
          />

          <path
            d="M122 72C125 66 132 65 143 65C153 65 161 64 166 63C159 71 148 75 136 75C132 75 129 77 127 81C125 77 123 75 122 72Z"
            fill="url(#foxCreamGrad)"
          />

          <g className="fox-eye-group">
            <circle cx="145.5" cy="59.5" r="3.1" fill="#2B0914" />
            <circle cx="146.4" cy="58.5" r="1.15" fill="#FFFDF5" />
            <circle
              cx="144.6"
              cy="60.5"
              r="0.55"
              fill="#FFB84D"
              fillOpacity="0.85"
            />
          </g>

          <circle cx="166.2" cy="63" r="2.2" fill="#1F050D" />
        </g>
      </svg>
    </div>
  )
}

export default FoxMascot
