require('dotenv').config();

const express = require('express');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const lastRequest = new Map();

// 3 requêtes max par IP / 15min
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3, 
  message: {
    error: "Trop de requêtes, réessaie plus tard."
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/send', contactLimiter, async (req, res) => {
  const { email, message } = req.body;

  if (!email || !message) {
    console.error("Un email n'a pas été envoyé (pas de mail ou message valide)")
    return res.status(400).json({ error: "Champs manquants" });
  }

  const ip = req.ip;
  const now = Date.now();

  if (lastRequest.has(ip) && now - lastRequest.get(ip) < 120_000) {
    // cooldown 2min
    return res.status(429).json({ error: "Attends avant de renvoyer un message" });
  }

  lastRequest.set(ip, now);

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: `${process.env.EMAIL_TO}`,
      subject: "Nouveau message du portfolio",
      text:
        `Nouveau message depuis le portfolio\n\n` +
        `IP: ${req.ip}\n\n` +
        `Email : ${email}\n\n` +
        `Message :\n${message}`
    });
    console.log("Un email a été envoyé")

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de l'envoi" });
  }
});

app.listen(port, () => {
  console.log(`Serveur lancé sur le port ${port}`);
});
