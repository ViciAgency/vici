"use server";

import { Resend } from "resend";
import { contact } from "@/content/site";
import { maxLengths, replyOptions } from "@/lib/contact";

// Sends the contact form to our inbox through Resend (resend.com). Its
// settings are environment variables, listed in .env.example.
//
// Anyone can post to a Server Action, not only our form, so this checks every
// field again. The visitor's address gets only a fixed confirmation (see the
// end), so the form can't be used to send anyone else our visitors' text.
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

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM || "Vici website <website@mail.viciagency.jp>";
  const inbox = process.env.CONTACT_TO || contact.email;
  // Name and business go in the subject, which has to be one line.
  const oneLine = (s) => s.replace(/\s+/g, " ");
  try {
    const { error } = await resend.emails.send({
      from,
      to: inbox,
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

  // A confirmation for the visitor. It goes to an address anyone can type in,
  // so it never includes anything they typed: otherwise the form could be used
  // to send someone else an email with a spammer's text in it. Their message
  // has already reached us, so if this one fails, the form still says "sent".
  try {
    const { error } = await resend.emails.send({
      from,
      to: fields.email,
      replyTo: inbox,
      subject: "We got your message",
      text: [
        "Hi,",
        "",
        "Thanks for getting in touch with Vici. We got your message and will get back to you soon.",
        "",
        "If you want to add anything, just reply to this email.",
        "",
        "Vici",
        `https://www.${contact.domain}`,
      ].join("\n"),
    });
    if (error) console.error(`Contact form: the confirmation wasn't sent (${error.name}: ${error.message})`);
  } catch (err) {
    console.error("Contact form: the call to Resend for the confirmation failed.", err);
  }
  return { status: "sent" };
}
