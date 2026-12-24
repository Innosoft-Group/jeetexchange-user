import React, { useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useLockBodyScroll } from '@/hooks';

interface BottomSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

// ===========================
// FRAMER MOTION BOTTOM SHEET (Recommended)
// ===========================

export const BottomSheetModal: React.FC<BottomSheetModalProps> = ({
  isOpen,
  onClose,
  children,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(isOpen);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Close if dragged down more than 100px or velocity is high
    const shouldClose = info.offset.y > 100 || info.velocity.y > 500;

    if (shouldClose) {
      onClose();
    }
  };

  return ReactDOM.createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-end justify-center lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{ touchAction: 'none' }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          {/* Bottom Sheet */}
          <motion.div
            ref={sheetRef}
            className="relative w-full max-w-md bg-background rounded-t-2xl shadow-xl max-h-[90dvh] pb-[env(safe-area-inset-bottom)] flex flex-col"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300,
              mass: 0.8,
            }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center py-3 cursor-grab active:cursor-grabbing shrink-0">
              <div className="h-1 w-10 rounded-full bg-gray-400/50" />
            </div>

            {/* Content */}
            <div className="flex-1 bg-white dark:bg-darkPanelBg overflow-y-auto overscroll-contain pb-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
export default BottomSheetModal;
