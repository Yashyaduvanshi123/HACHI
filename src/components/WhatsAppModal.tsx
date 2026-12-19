import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, X } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  itemLabel?: string;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  itemLabel,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const draftMessage = itemLabel
    ? `Hi HACHI! I would like to order / inquire about: ${itemLabel}.`
    : 'Hi HACHI! I would like to check today’s menu and place an order.';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-cream border border-espresso/15 p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-terracotta">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                  WhatsApp Order Inquiry
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-secondary hover:bg-espresso/10 hover:text-espresso transition-colors cursor-pointer"
                aria-label="Close WhatsApp modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="whatsapp-modal-title"
              className="mt-3 font-serif text-2xl font-semibold text-espresso"
            >
              Order via WhatsApp
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Once the verified HACHI Gwalior WhatsApp number is added to{' '}
              <code className="rounded bg-beige px-1.5 py-0.5 text-xs text-espresso">
                SHOP_INFO.verifiedWhatsAppNumber
              </code>
              , this button will open WhatsApp directly with your message pre-filled.
            </p>

            <div className="mt-4 rounded-xl bg-beige/60 border border-espresso/10 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-secondary mb-1.5">
                Prepared Message
              </p>
              <p className="text-sm text-espresso leading-relaxed">{draftMessage}</p>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-espresso hover:border-terracotta transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-espresso px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-cream hover:bg-terracotta transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
