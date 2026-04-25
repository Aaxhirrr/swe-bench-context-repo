import { applyDiscount } from "./discounts.js"
import { calculateTax } from "./tax-rules.js"

export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function calculateCheckoutTotal({ subtotal, discount = 0, taxRate = 0 }) {
  if (subtotal < 0) throw new Error("subtotal must be non-negative")
  if (discount < 0) throw new Error("discount must be non-negative")
  if (taxRate < 0) throw new Error("taxRate must be non-negative")

  const tax = calculateTax(subtotal, taxRate)
  const postTaxTotal = subtotal + tax

  // BUG: discount is applied after tax. The failing benchmark expects discount first.
  return applyDiscount(postTaxTotal, discount)
}
