const http = require("http");
const https = require("https");
const logQuote = require("./logger");

function getQuote(callback) {
  https
    .get("https://zenquotes.io/api/random", (res) => {
      let data = "";

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const json = JSON.parse(data);
          const quote = json[0];
          callback(null, quote);
        } catch (error) {
          callback(error, null);
        }
      });
    })
    .on("error", (err) => {
      callback(err, null);
    });
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    getQuote((err, quote) => {
      if (err) {
        res.end("Welcome to the Motivational Quotes Server!\nError fetching quote.");
      } else {
        logQuote(quote);
        res.end(
          `Welcome to the Motivational Quotes Server!\n\n"${quote.q}"\n— ${quote.a}`
        );
      }
    });
  } else {
    res.end("404 Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
