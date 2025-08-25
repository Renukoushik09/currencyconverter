

const rates = {
  USD: { INR: 83.5, EUR: 0.91, GBP: 0.78 },
  INR: { USD: 0.012, EUR: 0.011, GBP: 0.0094 },
  EUR: { USD: 1.1, INR: 91.5, GBP: 0.86 },
  GBP: { USD: 1.28, INR: 105.6, EUR: 1.16 },
};

const args = process.argv.slice(2);

if (args.length !== 3) {
  console.log("Usage: node currency-converter.js <amount> <from> <to>");
  process.exit(1);
}

const [amountStr, from, to] = args;
const amount = parseFloat(amountStr);

if (isNaN(amount)) {
  console.log("Amount must be a number!");
  process.exit(1);
}

if (!rates[from] || !rates[from][to]) {
  console.log("Conversion rate not available for given currencies.");
  process.exit(1);
}

const converted = amount * rates[from][to];
console.log(`${amount} ${from} = ${converted.toFixed(2)} ${to}`);
