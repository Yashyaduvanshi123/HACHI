import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const AnimatedCherryBlossomBranch: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  const blossoms = [
    { cx: 36, cy: 58, r: 14, delay: 0 },
    { cx: 74, cy: 48, r: 11, delay: 0.4 },
    { cx: 56, cy: 92, r: 13, delay: 0.8 },
    { cx: 108, cy: 76, r: 12, delay: 0.3 },
    { cx: 140, cy: 54, r: 10, delay: 1.0 },
    { cx: 92, cy: 122, r: 11, delay: 0.6 },
    { cx: 144, cy: 104, r: 13, delay: 0.2 },
    { cx: 178, cy: 82, r: 9, delay: 1.1 },
    { cx: 174, cy: 132, r: 11, delay: 0.7 },
    { cx: 206, cy: 114, r: 9, delay: 1.3 },
    { cx: 120, cy: 154, r: 9, delay: 0.9 },
  ];

  const buds = [
    { cx: 162, cy: 40, rot: 25 },
    { cx: 222, cy: 102, rot: 15 },
    { cx: 196, cy: 146, rot: 35 },
    { cx: 78, cy: 156, rot: -20 },
  ];

  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '0% 15%' }}
      animate={
        shouldReduceMotion
          ? undefined
          : {
            rotate: [-2, 2, -2],
          }
      }
      transition={{
        duration: 5.6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 260 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Main & Secondary Brown Branches */}
        <path
          d="M-14 24C28 44 64 66 102 92C136 115 168 128 208 136"
          stroke="#4A3528"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M42 54C74 44 112 42 152 32"
          stroke="#4A3528"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M78 76C64 106 54 134 44 166"
          stroke="#4A3528"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M114 98C142 90 174 84 202 74"
          stroke="#4A3528"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M94 86C106 118 114 140 120 164"
          stroke="#4A3528"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Independent Green Leaves on Branch */}
        <motion.g
          style={{ transformOrigin: '150px 34px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 4.4, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M148 34C162 24 176 28 174 38C162 42 152 38 148 34Z" fill="#6F7744" />
        </motion.g>

        <motion.g
          style={{ transformOrigin: '188px 132px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [2, -2.4, 2] }}
          transition={{ duration: 5.0, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M188 132C202 124 214 132 208 142C196 144 190 138 188 132Z" fill="#777B4B" />
        </motion.g>

        <path d="M30 88C16 86 10 98 20 104C30 102 32 94 30 88Z" fill="#777B4B" />
        <path d="M126 60C118 48 106 50 108 60C116 64 122 62 126 60Z" fill="#6F7744" />
        <path d="M62 132C48 130 44 142 54 146C62 144 64 136 62 132Z" fill="#777B4B" />

        {/* Unopened Pink Buds */}
        {buds.map((bud, i) => (
          <ellipse
            key={i}
            cx={bud.cx}
            cy={bud.cy}
            rx="4.5"
            ry="7"
            fill="#E39A8B"
            transform={`rotate(${bud.rot} ${bud.cx} ${bud.cy})`}
          />
        ))}

        {/* Full 5-Petal Cherry Blossoms */}
        {blossoms.map((b, i) => (
          <motion.g
            key={i}
            transform={`translate(${b.cx}, ${b.cy})`}
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.03, 1], rotate: [-1.2, 1.2, -1.2] }
            }
            transition={{
              duration: 5.0 + (i % 3) * 0.6,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy={-b.r * 0.56}
                rx={b.r * 0.44}
                ry={b.r * 0.6}
                fill="#E8A294"
                opacity="0.94"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r={b.r * 0.28} fill="#B85D4C" />
            <circle cx="0" cy="0" r={b.r * 0.13} fill="#F5EAD6" />
          </motion.g>
        ))}
      </svg>
    </motion.div>
  );
};

export const AnimatedTopHangingLeaves: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Cluster 1 */}
        <motion.g
          style={{ transformOrigin: '45px 0px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                rotate: [-2.2, 2.2, -2.2],
                y: [0, 3, 0],
                x: [0, 2, 0],
              }
          }
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M45 0C42 26 38 52 30 76" stroke="#5B6337" strokeWidth="1.6" />
          <path d="M42 22C28 18 20 26 24 34C34 34 40 28 42 22Z" fill="#777B4B" />
          <path d="M39 42C52 38 60 46 54 54C44 54 40 48 39 42Z" fill="#8C925A" />
          <path d="M34 62C22 60 16 68 22 74C30 74 34 68 34 62Z" fill="#777B4B" />
        </motion.g>

        {/* Cluster 2 (independent timing & delay) */}
        <motion.g
          style={{ transformOrigin: '108px 0px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                rotate: [1.8, -2.4, 1.8],
                y: [0, 4, 0],
                x: [0, -2.5, 0],
              }
          }
          transition={{
            duration: 5.7,
            delay: 0.75,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path d="M108 0C112 24 118 46 112 68" stroke="#5B6337" strokeWidth="1.5" />
          <path d="M110 18C124 14 132 22 126 30C116 30 112 24 110 18Z" fill="#777B4B" />
          <path d="M114 38C100 36 94 44 100 50C108 50 112 44 114 38Z" fill="#8C925A" />
          <path d="M114 56C124 54 130 62 124 68C116 68 114 62 114 56Z" fill="#777B4B" />
        </motion.g>
      </svg>
    </div>
  );
};

export const AnimatedRightBreezeLeaves: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '100% 25%' }}
      animate={
        shouldReduceMotion
          ? undefined
          : {
            rotate: [-2.2, 1.8, -2.2],
            x: [0, -3, 0],
            y: [0, 2, 0],
          }
      }
      transition={{
        duration: 6.2,
        delay: 0.35,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 110 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-hidden="true"
      >
        <path
          d="M112 24C84 34 62 54 44 82"
          stroke="#4E5631"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M92 34C78 20 62 24 64 38C76 42 86 38 92 34Z" fill="#5E6939" />
        <path d="M76 48C56 44 46 56 54 66C66 66 74 58 76 48Z" fill="#777B4B" />
        <path d="M64 68C48 72 42 86 52 94C62 90 66 78 64 68Z" fill="#5E6939" />
        <path d="M98 56C82 64 78 80 88 86C98 80 100 68 98 56Z" fill="#777B4B" />
      </svg>
    </motion.div>
  );
};

export const SeigaihaWaves: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 140 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {[
      { cx: 35, cy: 55 },
      { cx: 70, cy: 45 },
      { cx: 105, cy: 55 },
    ].map((w, idx) => (
      <g key={idx} stroke="#62503D" strokeWidth="1.2" opacity="0.48">
        <path d={`M${w.cx - 24} ${w.cy} A24 24 0 0 1 ${w.cx + 24} ${w.cy}`} />
        <path d={`M${w.cx - 17} ${w.cy} A17 17 0 0 1 ${w.cx + 17} ${w.cy}`} />
        <path d={`M${w.cx - 10} ${w.cy} A10 10 0 0 1 ${w.cx + 10} ${w.cy}`} />
      </g>
    ))}
  </svg>
);

export const OliveBrushArc: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 260 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Main textured olive dry-brush sweep */}
    <path
      d="M196 14C108 26 42 96 34 182C28 242 56 286 106 304"
      stroke="#777B4B"
      strokeWidth="36"
      strokeLinecap="round"
      opacity="0.58"
    />
    <path
      d="M174 22C96 38 42 104 38 186C35 236 58 276 96 296"
      stroke="#8B9059"
      strokeWidth="18"
      strokeLinecap="round"
      opacity="0.48"
    />
    {/* Fine dry-brush bristle streaks */}
    <path
      d="M214 16C128 28 62 92 50 176"
      stroke="#777B4B"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="18 6 40 8"
      opacity="0.55"
    />
    <path
      d="M148 34C74 58 26 118 22 198C20 242 40 282 72 304"
      stroke="#666A3D"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray="24 8 12 6"
      opacity="0.45"
    />
  </svg>
);

export const OliveBrushCircle: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M100 20C146 20 180 56 180 102C180 148 144 182 98 180C54 178 20 144 22 98C24 62 48 34 80 24"
      stroke="#777B4B"
      strokeWidth="16"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

export const DumplingSketch: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 72 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 34C10 18 22 10 36 10C50 10 62 18 62 34C62 41 52 44 36 44C20 44 10 41 10 34Z"
      fill="#E9D8BB"
      stroke="#2B2118"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M18 24C22 16 28 14 32 18M28 16C32 12 38 12 41 16M40 16C45 14 51 17 54 24"
      stroke="#2B2118"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const BotanicalHangingLeaves: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 110 150"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <motion.g
          style={{ transformOrigin: '14px 10px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M14 10C30 34 38 64 32 98C29 114 22 126 16 136"
            stroke="#81865B"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M28 52C44 62 56 76 62 94"
            stroke="#81865B"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity="0.55"
          />
          {[
            { x: 24, y: 30, rot: -24, scale: 0.85 },
            { x: 34, y: 66, rot: 22, scale: 0.9 },
            { x: 28, y: 102, rot: -28, scale: 0.8 },
            { x: 48, y: 68, rot: 18, scale: 0.75 },
            { x: 58, y: 88, rot: 35, scale: 0.7 },
          ].map((leaf, idx) => (
            <path
              key={idx}
              d="M0 0C7 -4 14 -1 16 4C9 8 3 5 0 0Z"
              fill="#81865B"
              opacity="0.55"
              transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.scale})`}
            />
          ))}
          <circle cx="16" cy="136" r="2.2" fill="#E8A294" opacity="0.7" />
        </motion.g>

        <motion.g
          style={{ transformOrigin: '52px 8px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [1.2, -1.5, 1.2] }}
          transition={{ duration: 6.4, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M52 8C66 26 78 48 86 74"
            stroke="#81865B"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.5"
          />
          {[
            { x: 64, y: 28, rot: 25, scale: 0.75 },
            { x: 76, y: 50, rot: -22, scale: 0.75 },
            { x: 84, y: 68, rot: 14, scale: 0.65 },
          ].map((leaf, idx) => (
            <path
              key={idx}
              d="M0 0C7 -4 14 -1 16 4C9 8 3 5 0 0Z"
              fill="#81865B"
              opacity="0.48"
              transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.scale})`}
            />
          ))}
        </motion.g>
      </svg>
    </div>
  );
};

export const HangingLantern: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '50% 0%' }}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              rotate: [-2.6, 2.6, -2.6],
            }
      }
      transition={{
        duration: 5.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 180"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <line x1="50" y1="0" x2="50" y2="34" stroke="#2B2118" strokeWidth="1.6" />
        <rect x="34" y="34" width="32" height="7" rx="2" fill="#2B2118" />
        <rect
          x="24"
          y="41"
          width="52"
          height="78"
          rx="24"
          fill="#F5EAD6"
          stroke="#2B2118"
          strokeWidth="1.8"
        />
        <line x1="25" y1="62" x2="75" y2="62" stroke="#2B2118" strokeWidth="1.1" opacity="0.55" />
        <line x1="24" y1="80" x2="76" y2="80" stroke="#2B2118" strokeWidth="1.1" opacity="0.55" />
        <line x1="25" y1="98" x2="75" y2="98" stroke="#2B2118" strokeWidth="1.1" opacity="0.55" />
        <rect x="36" y="119" width="28" height="7" rx="2" fill="#2B2118" />
        <line x1="50" y1="126" x2="50" y2="152" stroke="#A9572C" strokeWidth="2" />
      </svg>
    </motion.div>
  );
};

export const ToriiAndFujiSketch: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 180 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 142L72 86L96 86L155 142"
      stroke="#62503D"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.65"
    />
    <path
      d="M62 98L74 104L84 96L94 104L106 98"
      stroke="#62503D"
      strokeWidth="1.2"
      opacity="0.5"
    />
    <path
      d="M42 26C70 32 108 32 136 26"
      stroke="#A9572C"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <line x1="52" y1="42" x2="126" y2="42" stroke="#A9572C" strokeWidth="2.5" />
    <line x1="64" y1="30" x2="62" y2="74" stroke="#A9572C" strokeWidth="2.8" />
    <line x1="114" y1="30" x2="116" y2="74" stroke="#A9572C" strokeWidth="2.8" />
  </svg>
);

export const CurvedHandwrittenArrow: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 70 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M62 6C42 6 24 14 14 32"
      stroke="#62503D"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M11 23L13 34L23 30"
      stroke="#62503D"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AnimatedCornerPlant: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 130 130"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <motion.g
          style={{ transformOrigin: '14px 118px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [-1.6, 1.6, -1.6] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M14 118C22 86 36 56 58 28"
            stroke="#81865B"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path d="M26 88C14 78 12 68 22 68C28 74 28 82 26 88Z" fill="#81865B" opacity="0.58" />
          <path d="M38 62C50 54 58 56 54 66C46 68 40 64 38 62Z" fill="#81865B" opacity="0.52" />
          <path d="M50 38C40 30 38 20 48 22C54 28 52 34 50 38Z" fill="#81865B" opacity="0.6" />
          <circle cx="58" cy="28" r="2.2" fill="#E8A294" opacity="0.72" />
        </motion.g>
        <motion.g
          style={{ transformOrigin: '24px 118px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [1.4, -1.8, 1.4] }}
          transition={{ duration: 6.2, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M24 118C42 92 66 72 96 56"
            stroke="#81865B"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path d="M48 90C58 80 70 82 64 92C56 94 50 92 48 90Z" fill="#81865B" opacity="0.52" />
          <path d="M74 70C66 58 68 50 78 54C80 60 78 66 74 70Z" fill="#81865B" opacity="0.55" />
          <path d="M90 60C100 52 108 56 102 64C94 64 92 62 90 60Z" fill="#81865B" opacity="0.52" />
        </motion.g>
      </svg>
    </div>
  );
};

export const AnimatedBottomRightLeaves: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 160 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <motion.g
          style={{ transformOrigin: '145px 145px' }}
          animate={shouldReduceMotion ? undefined : { rotate: [2, -2.4, 2] }}
          transition={{ duration: 5.4, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M145 145C124 106 98 76 64 52" stroke="#5B6337" strokeWidth="2" strokeLinecap="round" />
          <path d="M122 108C136 92 146 96 138 110C128 112 124 110 122 108Z" fill="#777B4B" opacity="0.84" />
          <path d="M100 84C84 72 80 58 94 60C102 68 102 78 100 84Z" fill="#8C925A" opacity="0.8" />
          <path d="M74 60C58 50 56 38 68 40C76 46 76 54 74 60Z" fill="#777B4B" opacity="0.82" />
        </motion.g>
      </svg>
    </div>
  );
};

export const AnimatedFloatingLeaves: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  const floatingItems = [
    { left: '16%', top: '18%', type: 'leaf', duration: 9.5, delay: 0, driftX: 16, driftY: 38, rot: 25 },
    { left: '34%', top: '12%', type: 'petal', duration: 11.2, delay: 1.4, driftX: -14, driftY: 46, rot: -35 },
    { left: '46%', top: '24%', type: 'leaf', duration: 10.4, delay: 2.2, driftX: 12, driftY: 34, rot: 20 },
    { left: '24%', top: '64%', type: 'petal', duration: 12.0, delay: 0.8, driftX: -12, driftY: 30, rot: 30 },
    { left: '52%', top: '72%', type: 'leaf', duration: 8.8, delay: 1.8, driftX: 15, driftY: 32, rot: -22 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
      {floatingItems.map((item, idx) => (
        <motion.div
          key={idx}
          style={{ left: item.left, top: item.top }}
          className="absolute"
          animate={{
            y: [0, item.driftY, 0],
            x: [0, item.driftX, 0],
            rotate: [0, item.rot, 0],
            opacity: [0.35, 0.72, 0.35],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.type === 'leaf' ? (
            <svg width="20" height="14" viewBox="0 0 24 16" fill="none">
              <path d="M2 10C8 2 18 2 22 6C16 14 8 14 2 10Z" fill="#777B4B" opacity="0.72" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <ellipse cx="8" cy="8" rx="4.5" ry="6.5" fill="#E8A294" opacity="0.78" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};
