import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  src: string;
  alt: string;
}

export default function ImageZoom({ src, alt }: Props) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <div className="zoom-wrap" onClick={() => setZoomed(true)}>
        <img src={src} alt={alt} />
        <div className="zoom-hint">🔍 Böyüt</div>
      </div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            className="zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}>
            <motion.img
              src={src}
              alt={alt}
              className="zoom-full"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()} />
            <button className="zoom-close" onClick={() => setZoomed(false)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}