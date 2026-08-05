import { Resend } from "resend"

const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "hariadikarisman16@gmail.com"
const CONTACT_FROM =
  process.env.CONTACT_FROM_EMAIL || "Hariadi Portfolio <onboarding@resend.dev>"

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body
  return new Promise((resolve, reject) => {
    let data = ""
    req.on("data", (chunk) => {
      data += chunk
    })
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch (error) {
        reject(error)
      }
    })
    req.on("error", reject)
  })
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  if (req.method === "OPTIONS") {
    return res.status(204).end()
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({
      error: "Missing RESEND_API_KEY. Add it in Vercel project env settings.",
    })
  }

  try {
    const body = await readBody(req)
    const name = String(body.name || "").trim()
    const email = String(body.email || "").trim()
    const message = String(body.message || "").trim()

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Invalid email address." })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: [
        `You received a new message from your portfolio form.`,
        ``,
        `Name: ${name}`,
        `Visitor email (Reply-To): ${email}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: IBM Plex Sans, Arial, sans-serif; line-height: 1.5; color: #111;">
          <p>You received a new message from your portfolio form.</p>
          <p><strong>Name:</strong> ${escapeHtml(name)}<br/>
          <strong>Visitor email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          <hr/>
          <p style="color:#666;font-size:12px;">Click Reply in Gmail to answer ${escapeHtml(email)} directly.</p>
        </div>
      `,
    })

    if (error) {
      return res.status(502).json({ error: error.message || "Failed to send email." })
    }

    return res.status(200).json({ ok: true })
  } catch (error) {
    return res.status(500).json({
      error: error?.message || "Unexpected server error.",
    })
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}
