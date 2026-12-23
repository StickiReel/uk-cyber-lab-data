# UK Cyber Lab Index (`uk-cyber-lab-index`)

An open, machine-readable, zero-sponsor JSON dataset backing **[UK Cyber Check](https://ukcybercheck.co.uk)** — tracking UK Cyber Essentials pricing (GBP ex-VAT & 20% VAT), GOV.UK funding schemes, NCSC v3.3 / IASME Danzell readiness checks, and independent security lab results across 6 core categories.

## Editorial & Verification Standard
- **Ranking policy:** Strict `Best-in-Class → Best-Value → Free / Built-In` ladder.
- **Zero-slop rule:** No consumer VPN fear-mongering, no data-broker removal subscriptions (Incogni, DeleteMe, Aura), no scareware antivirus, and zero pay-to-rank listings.
- **Primary sources cited:**
  - **SE Labs** — Endpoint Security Home & Enterprise Q3 2026 (published 12 Nov 2026)
  - **AV-TEST** — Windows 11 Home Security Test (Oct 2026)
  - **AV-Comparatives** — Business Security Test Aug–Nov 2026 (published 15 Dec 2026)
  - **Cure53** — Public cryptographic & client security audits (Bitwarden, Proton)
  - **ETH Zurich** — Zero-knowledge cloud password manager research (Feb 2026)
  - **OpenPhish & CERT Polska DNS Benchmark** — `arXiv:2612.34034` (21 Dec 2026, 9,646 fresh phishing domains)
  - **GOV.UK / NCSC / IASME** — Cyber Essentials Funding Package (3 Nov 2026) & Requirements for IT Infrastructure v3.3 / Danzell (27 Apr 2026)

## Files
- `uk-cyber-lab-index.json` — Primary structured dataset (schema v1.0.0)
- `scripts/verify-sources.mjs` — Weekly freshness & primary-source HTTP reachability verifier (Node 20+ native `fetch`, zero npm dependencies)

## Usage
```bash
node scripts/verify-sources.mjs
```

## Disclaimer
Independent UK resource — not affiliated with, endorsed by, or certified by the NCSC, IASME, or HM Government.

## Licence
- Dataset (`uk-cyber-lab-index.json`): **CC-BY-4.0** (attribution to UK Cyber Check / primary labs)
- Scripts (`scripts/*.mjs`): **MIT**
