"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedGradientProps {
    colors?: string[]
    speed?: number
    blur?: "light" | "medium" | "heavy"
    className?: string
}

export function AnimatedGradient({
    colors = ["#0d5038", "#1a1a1a", "#0a3d2c"],
    speed = 0.05,
    blur = "medium",
    className,
}: AnimatedGradientProps) {
    const blurClass = {
        light: "blur-xl",
        medium: "blur-2xl",
        heavy: "blur-3xl",
    }

    return (
        <div className={cn("absolute inset-0 overflow-hidden", className)}>
            {colors.map((color, index) => (
                <motion.div
                    key={index}
                    className={cn("absolute rounded-full mix-blend-multiply dark:mix-blend-screen opacity-30", blurClass[blur])}
                    animate={{
                        x: [
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                        ],
                        y: [
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                            `${Math.random() * 100}%`,
                        ],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 10 / speed,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: index * 2,
                    }}
                    style={{
                        background: color,
                        width: `${40 + index * 20}%`,
                        height: `${40 + index * 20}%`,
                        left: `${index * 20}%`,
                        top: `${index * 10}%`,
                    }}
                />
            ))}
        </div>
    )
}
