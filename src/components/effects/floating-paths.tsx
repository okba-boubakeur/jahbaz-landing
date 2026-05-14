"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"

function FloatingPaths({ position }: { position: number }) {
    const paths = useMemo(() => Array.from({ length: 24 }, (_, i) => {
        const randomDashLength = 60 + Math.random() * 80
        const randomGap = 150 + Math.random() * 100
        const randomDuration = 8 + Math.random() * 12
        const randomDelay = Math.random() * 10

        return {
            id: i,
            d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position
                } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position
                } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position
                } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
            width: 0.8 + i * 0.02,
            dashLength: randomDashLength,
            dashGap: randomGap,
            duration: randomDuration,
            delay: randomDelay,
        }
    }), [position])

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 696 316" fill="none">
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="rgba(52, 211, 153, 0.6)"
                        strokeWidth={path.width}
                        fill="none"
                        initial={{
                            strokeDasharray: `${path.dashLength} ${path.dashGap}`,
                            strokeDashoffset: path.dashLength + path.dashGap,
                            opacity: 0.3 + path.id * 0.02,
                        }}
                        animate={{
                            strokeDashoffset: [
                                path.dashLength + path.dashGap,
                                -(path.dashLength + path.dashGap),
                            ],
                        }}
                        transition={{
                            duration: path.duration,
                            repeat: Infinity,
                            ease: "linear",
                            delay: path.delay,
                        }}
                    />
                ))}
            </svg>
        </div>
    )
}

function FlippedFloatingPaths({ position }: { position: number }) {
    const paths = useMemo(() => Array.from({ length: 24 }, (_, i) => {
        const randomDashLength = 60 + Math.random() * 80
        const randomGap = 150 + Math.random() * 100
        const randomDuration = 8 + Math.random() * 12
        const randomDelay = Math.random() * 10

        return {
            id: i,
            d: `M${696 + 380 - i * 5 * position} ${-189 - i * 6}C${696 + 380 - i * 5 * position} ${-189 - i * 6} ${696 + 312 - i * 5 * position} ${216 - i * 6} ${696 - 152 + i * 5 * position} ${343 - i * 6}C${696 - 616 + i * 5 * position} ${470 - i * 6} ${696 - 684 + i * 5 * position} ${875 - i * 6} ${696 - 684 + i * 5 * position} ${875 - i * 6}`,
            width: 0.8 + i * 0.02,
            dashLength: randomDashLength,
            dashGap: randomGap,
            duration: randomDuration,
            delay: randomDelay,
        }
    }), [position])

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 696 316" fill="none">
                {paths.map((path) => (
                    <motion.path
                        key={`flipped-${path.id}`}
                        d={path.d}
                        stroke="rgba(52, 211, 153, 0.6)"
                        strokeWidth={path.width}
                        fill="none"
                        initial={{
                            strokeDasharray: `${path.dashLength} ${path.dashGap}`,
                            strokeDashoffset: path.dashLength + path.dashGap,
                            opacity: 0.3 + path.id * 0.02,
                        }}
                        animate={{
                            strokeDashoffset: [
                                path.dashLength + path.dashGap,
                                -(path.dashLength + path.dashGap),
                            ],
                        }}
                        transition={{
                            duration: path.duration,
                            repeat: Infinity,
                            ease: "linear",
                            delay: path.delay,
                        }}
                    />
                ))}
            </svg>
        </div>
    )
}

export function BackgroundPaths() {
    return (
        <div className="absolute inset-0 overflow-hidden opacity-60">
            <FloatingPaths position={1} />
            <FloatingPaths position={-1} />
            <FlippedFloatingPaths position={1} />
            <FlippedFloatingPaths position={-1} />
        </div>
    )
}
