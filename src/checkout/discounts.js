import { roundMoney } from "./pricing.js"

export function applyDiscount(amount, discount) {
  return roundMoney(Math.max(0, amount - discount))
}

export function normalizeDiscount(discount) {
  return roundMoney(Math.max(0, discount))
}
