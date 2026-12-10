# mPokket Pulse — Alternate-Data Underwriting & EMI Stress Sandbox

An interactive, 100% client-side thin-file credit underwriting, FOIR affordability, and EMI stress-testing sandbox built for **mPokket** (`https://www.mpokket.in` | `support@mpokket.com`).

## Key Features

- **3 Young-India Borrower Personas:** *College Student (NTC)*, *Young Salaried Analyst*, and *Gig / Delivery Partner*.
- **Alternate-Data Credit Score (300–900):** Live scoring from UPI utility/rent discipline, verified monthly bank inflow, and 90-day NACH/UPI bounces.
- **FOIR & Income-Shock Stress Test:** Simulate a `-20%` inflow dip to test EMI resilience and see instant `Instant Approve` / `Cap & Approve` / `Manual Review` decisions.

## Local Development

```bash
npm install
npm test -- --run
npm run build
```
