# Pricing Rules

Checkout totals must apply item-level and cart-level discounts before tax.

The intended order is:

1. Start from subtotal.
2. Apply discounts to produce taxable subtotal.
3. Apply tax to the discounted taxable subtotal.
4. Round the final total to cents.

For `subtotal=100`, `discount=20`, and `taxRate=0.10`, the total is `88`.
