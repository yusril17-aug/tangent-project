import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

/* ─── Button ─── */
export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

/* ─── File Badge ─── */
export interface FileBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  format: string;
}

/* ─── Panel ─── */
export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: "div" | "section" | "article" | "aside";
}
