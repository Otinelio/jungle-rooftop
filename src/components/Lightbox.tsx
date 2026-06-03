import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

export function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: { src: string; caption?: string }[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 z-[80] flex items-center justify-center"
          onClick={onClose}
        >
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="absolute top-6 right-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid"><X /></button>
          <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid"><ChevronLeft /></button>
          <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-6 w-12 h-12 rounded-full bg-night-mid/70 flex items-center justify-center text-white hover:bg-night-mid"><ChevronRight /></button>
          <motion.img
            key={index}
            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            src={images[index].src}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
