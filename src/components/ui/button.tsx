import type { ButtonHTMLAttributes, ReactNode } from "react"
import styles from "./button.module.scss"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: "primary" | "secondary"
}

export const Button = ({ children, variant = "primary", className = "", ...props }: ButtonProps) => {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
