// Turns a message with [placeholders] into the body of a WhatsApp Business
// Platform template, and checks it against the rules Meta reviews first.

export const BODY_LIMIT = 1024;

export type ApiTemplate = { body: string; variables: string[]; problems: string[] };

export function toApiTemplate(message: string): ApiTemplate {
  const variables: string[] = [];
  const body = message
    .replace(/\[([^\]\n]{1,60})\]/g, (_match, label: string) => {
      const name = label.trim();
      if (!variables.includes(name)) variables.push(name);
      return `{{${variables.indexOf(name) + 1}}}`;
    })
    .trim();

  const problems: string[] = [];
  if (body.length > BODY_LIMIT) problems.push(`It's ${body.length} characters long, and a template body can have ${BODY_LIMIT}.`);
  // Formatting marks around a variable don't count as text.
  const bare = body.replace(/[*_~\s]/g, "");
  if (/^\{\{\d+\}\}/.test(bare)) problems.push("It starts with a variable. Add a word before it.");
  if (/\{\{\d+\}\}$/.test(bare)) problems.push("It ends with a variable. Add a word after it.");
  if (/\}\}\s*\{\{/.test(body)) problems.push("Two variables sit next to each other. Put a word between them.");
  return { body, variables, problems };
}
