import { roundMoney } from "./pricing.js"

export function calculateTax(amount, taxRate) {
  return roundMoney(amount * taxRate)
}

export function taxableSubtotal(subtotal, discount) {
  return roundMoney(Math.max(0, subtotal - discount))
}
