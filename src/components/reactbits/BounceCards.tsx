"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export interface BounceCardItem {
  image: string;
  caption: string;
}

const DEFAULT_TRANSFORMS = [
  { rotate: -9, x: -120, y: 18 },
  { rotate: -3, x: -40, y: -4 },
  { rotate: 4, x: 40, y: 4 },
  { rotate: 10, x: 120, y: 20 },
];

export function BounceCards({ items }: { items: BounceCardItem[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="relative h-[370px] sm:h-[430px] w-full flex items-center justify-center select-none">
      {items.slice(0, 4).map((item, idx) => {
        const base = DEFAULT_TRANSFORMS[idx] ?? { rotate: 0, x: 0, y: 0 };
        const isHovered = hoveredIdx === idx;
        let offsetX = base.x;
        let offsetY = base.y;
        let rotate = base.rotate;

        if (hoveredIdx !== null) {
          if (isHovered) {
            rotate = 0;
            offsetY = -20;
          } else if (idx < hoveredIdx) {
            offsetX = base.x - 58;
            rotate = base.rotate - 4;
          } else {
            offsetX = base.x + 58;
            rotate = base.rotate + 4;
          }
        }

        return (
          <motion.div
            key={item.image}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => setHoveredIdx((prev) => (prev === idx ? null : idx))}
            animate={{
              x: offsetX,
              y: offsetY,
              rotate,
              scale: isHovered ? 1.08 : 0.96,
              zIndex: isHovered ? 30 : 10 + idx,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="absolute w-[185px] sm:w-[235px] bg-cream p-2.5 pb-4 rounded-[22px] border border-espresso/12 shadow-[0_24px_50px_-24px_rgba(36,22,18,0.45)] cursor-pointer"
          >
            <div className="aspect-[3/4] rounded-[15px] overflow-hidden bg-sand">
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
            <p className="font-display italic text-center text-sm sm:text-base text-walnut mt-2.5 truncate px-1">
              {item.caption}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}

