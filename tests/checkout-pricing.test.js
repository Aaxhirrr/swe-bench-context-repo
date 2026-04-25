import test from "node:test"
import assert from "node:assert/strict"
import { calculateCheckoutTotal } from "../src/checkout/pricing.js"

test("applies discount before tax", () => {
  const total = calculateCheckoutTotal({
    subtotal: 100,
    discount: 20,
    taxRate: 0.1
  })

  assert.equal(total, 88)
})

test("does not produce negative totals when discount exceeds subtotal", () => {
  const total = calculateCheckoutTotal({
    subtotal: 30,
    discount: 50,
    taxRate: 0.1
  })

  assert.equal(total, 0)
})
