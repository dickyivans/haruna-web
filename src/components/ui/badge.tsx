import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold font-body transition-colors",
  {
    variants: {
      variant: {
        default:   "bg-[var(--color-primary)] text-white",
        secondary: "bg-[var(--color-primary-faint)] text-[var(--color-primary)]",
        outline:   "border border-[var(--color-primary)] text-[var(--color-primary)]",
        accent:    "bg-[var(--color-accent-light)] text-[var(--color-accent)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
