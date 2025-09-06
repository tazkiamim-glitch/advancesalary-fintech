import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Bangla number conversion utilities
const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

export function toBanglaNumber(num: number | string): string {
  const numStr = num.toString()
  return numStr.replace(/\d/g, (digit) => banglaDigits[parseInt(digit)])
}

export function fromBanglaNumber(banglaStr: string): string {
  return banglaStr.replace(/[০-৯]/g, (digit) => {
    const index = banglaDigits.indexOf(digit)
    return index !== -1 ? index.toString() : digit
  })
}
