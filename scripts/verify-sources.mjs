#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, "..", "uk-cyber-lab-index.json");

const raw = await readFile(dataPath, "utf8");
const data = JSON.parse(raw);

const today = new Date();
const firstStepDeadline = new Date(data.fundingSchemes.firstStepFund.deadline + "T23:59:59Z");
const daysUntilFirstStep = Math.ceil((firstStepDeadline - today) / 86_400_000);

console.log(`UK Cyber Lab Index v${data.schemaVersion} (last verified: ${data.lastVerified})`);
console.log(`First Step Fund deadline (${data.fundingSchemes.firstStepFund.deadline}): ${daysUntilFirstStep} days remaining`);
if (daysUntilFirstStep <= 0) {
  console.warn("WARNING: First Step Fund deadline has passed — flip banner and discount logic!");
}

const offlineMode = process.argv.includes("--offline");
if (offlineMode) {
  console.log(`Offline schema check passed: ${data.categories.length} categories, ${data.iasmeFees2026.bands.length} IASME bands, ${data.v33DanzellChecks.length} v3.3 checks.`);
  process.exit(0);
}

const urls = [
  ...data.editorialPolicy.primarySources.map((s) => ({ name: s.name, url: s.url })),
  { name: "First Step Fund GOV.UK", url: data.fundingSchemes.firstStepFund.sourceUrl },
];

let okCount = 0;
for (const item of urls) {
  try {
    const res = await fetch(item.url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: { "User-Agent": "UKCyberCheck-FreshnessBot/1.0" },
    });
    const ok = res.status >= 200 && res.status < 400;
    if (ok) okCount++;
    console.log(`[${res.status}] ${item.name} -> ${item.url}`);
  } catch (err) {
    console.log(`[ERR] ${item.name} -> ${err.message}`);
  }
}
console.log(`Checked ${urls.length} primary sources (${okCount} returned 2xx/3xx).`);
