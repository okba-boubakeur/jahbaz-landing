"use client"

import { cn } from "@/lib/utils"

interface GlowProps {
    variant?: "top" | "bottom" | "center"
    className?: string
}

export function Glow({ variant = "center", className }: GlowProps) {
    return (
        <div
            className={cn(
                "absolute pointer-events-none",
                variant === "top" && "inset-x-0 top-0 h-96 -translate-y-1/2",
                variant === "bottom" && "inset-x-0 bottom-0 h-96 translate-y-1/2",
                variant === "center" && "inset-0",
                className
            )}
        >
            <div
                className={cn(
                    "absolute inset-0 blur-3xl",
                    variant === "top" &&
                    "bg-gradient-to-b from-primary/30 via-primary/10 to-transparent",
                    variant === "bottom" &&
                    "bg-gradient-to-t from-primary/30 via-primary/10 to-transparent",
                    variant === "center" &&
                    "bg-radial-gradient from-primary/20 to-transparent"
                )}
            />
        </div>
    )
}
