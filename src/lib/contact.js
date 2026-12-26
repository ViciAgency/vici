// Shared by the contact form (src/components/contact-form.js) and the action
// that sends it (src/app/actions.js), so both check the same things.

export const replyOptions = ["Email", "Phone", "WhatsApp"];

// The longest value each field takes. The form stops typing there, and the
// action turns down anything longer.
export const maxLengths = { name: 100, email: 254, phone: 40, website: 500, message: 5000 };

// Reply options that need a phone number.
export const phoneReplies = ["Phone", "WhatsApp"];
