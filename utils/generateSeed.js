import fs from "fs";
import path from "path";
import csv from "csv-parser";
import { randomInt } from "crypto";

// Random value pools
const devices = ["Mobile", "Tablet", "Desktop"];
const countries = ["Canada", "United States", "United Kingdom", "Germany", "France"];
const channels = ["Online", "POS", "ATM"];
const currencies = ["CAD", "USD", "EUR", "GBP"];

// Pick random helper
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function normalizeAction(val) {
  if (!val) return "Allow"; // default fallback

  // Remove commas, quotes, weird characters
  const cleaned = val.replace(/[^a-zA-Z]/g, "").trim().toLowerCase();

  if (cleaned === "allow") return "Allow";
  if (cleaned === "block") return "Block";

  return "Allow";
}

function normalizeRisk(val) {
  if (!val) return "Low";
  const cleaned = val.replace(/[^a-zA-Z]/g, "").trim().toLowerCase();

  if (cleaned === "low") return "Low";
  if (cleaned === "medium") return "Medium";
  if (cleaned === "high") return "High";

  return "Low";
}

const results = [];
const csvFile = "./credit_fraud_dashboard_last_6_months.csv";
const outputFile = "./seed.sql";

fs.createReadStream(csvFile)
  .pipe(csv())
    .on("data", (row) => {
    const sqlRow = `(UUID(),
        ${row.Time},
        ${row.fraud_probability_pct},
        ${row.Amount},
        '${normalizeRisk(row.risk_band)}',
        '${normalizeAction(row.recommended_action)}',
        '${row.transaction_datetime}',
        '${pick(devices)}',
        '${pick(countries)}',
        '${pick(channels)}',
        '${pick(currencies)}',
        ${randomInt(0, 3)}
        )`;
    results.push(sqlRow);
    })
  .on("end", () => {
    const sql =
      `INSERT INTO expenses (
        id,
        time,
        fraud_probability,
        amount,
        risk_band,
        recommended_action,
        transaction_datetime,
        device,
        country,
        transaction_channel,
        currency,
        flag_recurrence
      ) VALUES\n` +
      results.join(",\n") +
      ";";

    fs.writeFileSync(outputFile, sql);
    console.log("seed.sql generated successfully!");
  });