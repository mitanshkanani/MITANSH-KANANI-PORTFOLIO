export interface Message {
  name: string;
  email: string;
  message: string;
}

const LIMITS: Record<keyof Message, number> = { name: 200, email: 320, message: 5000 };

/** Shared by the form and the API route, so both agree on what a valid message is. */
export function checkMessage(input: Partial<Record<keyof Message, unknown>>) {
  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const message: Message = { name: text(input.name), email: text(input.email), message: text(input.message) };
  const errors: Partial<Record<keyof Message, string>> = {};

  if (!message.name) errors.name = "Tell me your name.";
  if (!message.email) errors.email = "I need an email address to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) errors.email = "That email address doesn't look right. Check it for typos.";
  if (!message.message) errors.message = "Write a message first.";
  for (const key of Object.keys(LIMITS) as (keyof Message)[]) {
    if (message[key].length > LIMITS[key]) errors[key] = `Keep this under ${LIMITS[key]} characters.`;
  }
  return { message, errors, valid: Object.keys(errors).length === 0 };
}
