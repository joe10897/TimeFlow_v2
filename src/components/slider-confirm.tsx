"use client"

import * as React from "react"
import { motion, useMotionValue, useTransform, useAnimation } from "framer-motion"
import { cn } from "@/lib/utils"
import { ArrowRight, Check } from "lucide-react"

interface SliderConfirmProps {
  onConfirm: () => void
  isSubmitting?: boolean
  label?: string
  successLabel?: string
}

export function SliderConfirm({ 
  onConfirm, 
  isSubmitting = false,
  label = "滑動打卡",
  successLabel = "打卡成功"
}: SliderConfirmProps) {
  const [isConfirmed, setIsConfirmed] = React.useState(false)
  const constraintsRef = React.useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const controls = useAnimation()
  
  // Transform background opacity based on drag progress
  const bgOpacity = useTransform(x, [0, 200], [0.5, 1])
  const textOpacity = useTransform(x, [0, 150], [1, 0])

  const handleDragEnd = async (_: any, info: any) => {
    if (isConfirmed || isSubmitting) return

    const offset = info.offset.x
    const threshold = 200 // Threshold to trigger confirm

    if (offset > threshold) {
      setIsConfirmed(true)
      if (navigator.vibrate) navigator.vibrate(50) // Haptic feedback
      onConfirm()
    } else {
      controls.start({ x: 0 }) // Snap back
    }
  }

  return (
    <div className="relative w-full max-w-[320px] h-16 rounded-full bg-muted overflow-hidden select-none touch-none">
      {/* Background fill animation */}
      <motion.div 
        className={cn(
          "absolute inset-0 bg-primary/20",
          isConfirmed && "bg-green-500 transition-colors duration-500"
        )}
        style={{ width: x }}
      />

      {/* Constraints container */}
      <div ref={constraintsRef} className="absolute inset-0 p-1 flex items-center">
        <motion.div
          drag="x"
          dragConstraints={constraintsRef}
          dragElastic={0.1}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          animate={controls}
          style={{ x }}
          className={cn(
            "relative z-10 w-14 h-14 rounded-full bg-background shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing",
            (isConfirmed || isSubmitting) && "cursor-default"
          )}
        >
           {isSubmitting ? (
             <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
           ) : isConfirmed ? (
             <Check className="w-6 h-6 text-green-500" />
           ) : (
             <ArrowRight className="w-6 h-6 text-primary" />
           )}
        </motion.div>
      </div>

      {/* Label Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {isConfirmed ? (
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-green-600 font-bold"
          >
            {successLabel}
          </motion.span>
        ) : (
          <motion.span 
            style={{ opacity: textOpacity }}
            className="text-muted-foreground font-medium tracking-wide"
          >
            {label}
          </motion.span>
        )}
      </div>
    </div>
  )
}
