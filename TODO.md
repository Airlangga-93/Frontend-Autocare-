# Maintenance Queue Fix Progress

## Plan

Fix ServiceCheckout.jsx:

- Proper price parsing for packages like "Rp 150rb - 350rb" → use average/representative value
- Add `type: "Maintenance"` and `service_package` to payload
- Ensure appears in admin /services queue

## Steps

- [x] 1. Create this TODO.md
- [ ] 2. Update ServiceCheckout.jsx
- [ ] 3. Test: Select package → fill form → submit → check ManageServices queue
- [ ] 4. Complete

Current file: src/pages/ServiceCheckout.jsx
