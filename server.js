import express from "express";
import { rateLimit } from "express-rate-limit";
import nodemailer from "nodemailer";
import { end, networks } from "./campaign.js";

const app = express();
const { SMTP_HOST, SMTP_PORT = "587", SMTP_USER, SMTP_PASS, SMTP_FROM, ENTRY_TO } = process.env;
const ready = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && SMTP_FROM && ENTRY_TO);
const transport = nodemailer.createTransport({
  host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === "465",
  requireTLS: true, auth: { user: SMTP_USER, pass: SMTP_PASS },
  connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
});

app.get("/api/register", (_, res) => {
  res.set("Cache-Control", "no-store").json({ recipient: ready ? ENTRY_TO : null });
});
app.post("/api/register", rateLimit({ windowMs: 60000, limit: 5 }),
  express.json({ limit: "1kb" }), async (req, res) => {
    const { mobile, network, consent, recipient } = req.body || {};
    if (Date.now() >= end) return res.sendStatus(410);
    if (!networks.includes(network) || typeof mobile !== "string" ||
        !/^[6-9][0-9]{9}$/.test(mobile) || consent !== true) return res.sendStatus(400);
    if (!ready || recipient !== ENTRY_TO) return res.sendStatus(503);
    try {
      await transport.sendMail({
        from: SMTP_FROM, to: ENTRY_TO, subject: "Pongal giveaway registration",
        text: ["Network: " + network, "Mobile: +91 " + mobile].join("\n"),
      });
      res.json({ sent: true });
    } catch {
      res.sendStatus(502);
    }
  });

const dev = process.argv.includes("--dev");
if (dev) {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true } });
  app.use(vite.middlewares);
} else {
  app.use(express.static("dist"));
}
const port = Number(process.env.PORT || (dev ? 5173 : 4173));
app.listen(port, dev ? "127.0.0.1" : "0.0.0.0", () => console.log("Listening on port", port));

