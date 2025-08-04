const fs = require("fs");
const path = require("path");
const os = require("os");

function logQuote(quote) {
  const logDir = path.join(__dirname, "logs");

  // Create logs folder if it doesn't exist
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
  }

  const filePath = path.join(logDir, "quote-log.txt");
  const username = os.userInfo().username;

  const log = `[${new Date().toLocaleString()}] (${username}) "${quote.q}" — ${quote.a}\n`;

  fs.appendFileSync(filePath, log);
}

module.exports = logQuote;
