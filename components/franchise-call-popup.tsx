"use client"

import { useState, useEffect } from "react"
import { PhoneCall, X, FileText } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function FranchiseCallPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 5000) // 5 seconds delay

    return () => clearTimeout(timer)
  }, [])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-end sm:justify-end p-4 sm:p-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="pointer-events-auto w-full max-w-md bg-[#1F1610]/95 backdrop-blur-md border border-[#834024]/40 rounded-2xl p-6 shadow-2xl text-[#F6EEE5] relative overflow-hidden"
        >
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#834024] via-[#D4A373] to-[#834024]" />

          {/* Close button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-1.5 text-[#F6EEE5]/60 hover:text-[#F6EEE5] hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close popup"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#834024]/30 border border-[#834024]/50 rounded-xl text-[#D4A373] shrink-0 mt-1">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-2 pr-4">
              <h3 className="font-['Bebas_Neue'] text-2xl tracking-wide text-[#F6EEE5]">
                Ready to Join Brownland Coffee?
              </h3>
              <p className="text-xs sm:text-sm text-[#F6EEE5]/80 leading-relaxed font-sans">
                Speak directly with our franchise expansion team to clarify all royalty & investment questions.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <a
                  href="tel:+916265470873"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#834024] hover:bg-[#a1512f] text-[#F6EEE5] font-['Bebas_Neue'] text-lg tracking-wider rounded-lg transition-all shadow-md active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call +91 6265470873
                </a>
                <a
                  href="/Brownland%20Franchise%20enquirey.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-transparent border border-[#F6EEE5]/30 hover:bg-white/10 text-[#F6EEE5] font-['Bebas_Neue'] text-base tracking-wider rounded-lg transition-all text-center"
                >
                  <FileText className="w-4 h-4" />
                  View Factsheet
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
