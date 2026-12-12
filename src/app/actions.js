"use server";

import { Resend } from "resend";
import { contact } from "@/content/site";
import { maxLengths, replyOptions } from "@/lib/contact";

// Sends the contact form to our inbox through Resend (resend.com). Its
// settings are environment variables, listed in .env.example.
//
// Anyone can post to a Server Action, not only our form, so this checks every
// field again. The visitor's address only goes in Reply-To: the form can't be
// used to send email to anyone but us.
export async function sendContactMessage(prevState, formData) {
  // Browsers send textarea line breaks as \r\n. Count them as one character,
  // like the textarea's maxLength does.
  const get = (key) => String(formData.get(key) ?? "").replace(/\r\n?/g, "\n").trim();
  const fields = {
    name: get("name"),
    business: get("business"),
    email: get("email"),
    website: get("website"),
    message: get("message"),
    reply: get("reply"),
  };
  // Every error sends back what they typed, so the form can show it again.
  const fail = (error) => ({ status: "error", error, fields });

  // A field people can't see. Bots fill it in, so drop the message but tell
  // the bot it was sent.
  if (get("botcheck")) return { status: "sent" };

  if (!fields.name || !fields.business || !fields.email || !fields.message) return fail("missing");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return fail("email");
  // The form can't go past these, so only a bot gets here.
  if (Object.entries(maxLengths).some(([key, max]) => fields[key].length > max)) return fail("send");
  const reply = replyOptions.includes(fields.reply) ? fields.reply : replyOptions[0];

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY isn't set, so the message wasn't sent.");
    return fail("send");
  }

  // Name and business go in the subject, which has to be one line.
  const oneLine = (s) => s.replace(/\s+/g, " ");
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM || "Vici website <website@mail.viciagency.jp>",
      to: process.env.CONTACT_TO || contact.email,
      replyTo: fields.email,
      subject: `New message from ${oneLine(fields.name)} (${oneLine(fields.business)})`,
      text: [
        `Name: ${fields.name}`,
        `Business: ${fields.business}`,
        `Email: ${fields.email}`,
        `Store link: ${fields.website || "none"}`,
        `Best way to reply: ${reply}`,
        "",
        "What do you need?",
        fields.message,
        "",
        `Sent from the contact form on ${contact.domain}.`,
      ].join("\n"),
    });
    if (error) {
      console.error(`Contact form: Resend didn't send the message (${error.name}: ${error.message})`);
      return fail("send");
    }
  } catch (err) {
    console.error("Contact form: the call to Resend failed.", err);
    return fail("send");
  }
  return { status: "sent" };
}
