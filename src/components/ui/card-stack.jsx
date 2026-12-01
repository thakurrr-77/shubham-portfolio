"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

let interval;

export const CardStack = ({ items, offset, scaleFactor }) => {
  const CARD_OFFSET = offset || 10;
  const SCALE_FACTOR = scaleFactor || 0.06;
  const [cards, setCards] = useState(items);
  const containerRef = useRef(null);

  useEffect(() => {
    startFlipping();
    return () => clearInterval(interval);
  }, []);

  const startFlipping = () => {
    interval = setInterval(() => {
      setCards((prevCards) => {
        const newArray = [...prevCards];
        newArray.unshift(newArray.pop());
        return newArray;
      });
    }, 5000);
  };


  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] flex items-center justify-center"
    >
      <div className="relative h-[450px] w-full max-w-sm">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className="absolute rounded-3xl p-6 shadow-xl border border-neutral-200 dark:border-white/[0.1] bg-white dark:bg-black w-full origin-top"
            style={{
              height: '450px'
            }}
            animate={{
              top: index * -CARD_OFFSET,
              scale: 1 - index * SCALE_FACTOR,
              zIndex: cards.length - index,
            }}
          >
            {/* Card Content - Centered Vertically */}
            <div className="h-full flex flex-col items-center justify-center text-neutral-700 dark:text-neutral-200 w-full">
              {card.content}
            </div>

            {/* Optional Name/Designation */}
            {(card.name || card.designation) && (
              <div className="absolute bottom-6 left-0 right-0 text-center">
                {card.name && (
                  <p className="text-neutral-500 font-medium dark:text-white">
                    {card.name}
                  </p>
                )}
                {card.designation && (
                  <p className="text-neutral-400 font-normal dark:text-neutral-200">
                    {card.designation}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
