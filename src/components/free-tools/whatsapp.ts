// Phone numbers, links and small browser helpers shared by the free tools.

export const MAX_MESSAGE = 1000;

/**
 * Reduces what someone typed to the bare international number wa.me expects:
 * country code + number, digits only, no "+", no leading "00".
 */
export function parsePhone(raw: string): { digits: string; error?: string } {
  const value = raw.trim();
  if (!value) return { digits: "" };
  if (/[^\d\s()+.\-]/.test(value)) return { digits: "", error: "Use digits only. Spaces, dashes, brackets and + are fine." };
  let digits = value.replace(/\D/g, "");
  if (!value.startsWith("+") && digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) {
    return { digits: "", error: "Start with the country code, such as 1 for the US or 55 for Brazil, not with 0." };
  }
  if (digits.length < 7) return { digits: "", error: "That number looks too short. Include the country code." };
  if (digits.length > 15) return { digits: "", error: "Phone numbers have at most 15 digits, including the country code." };
  return { digits };
}

/** The click-to-chat URL; an all-whitespace message is left off. */
export function waLink(digits: string, message: string) {
  return `https://wa.me/${digits}${message.trim() ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Copies text, including in in-app browsers that block the clipboard API. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // Nothing left to try: the text on the page can still be selected.
    }
    area.remove();
    return copied;
  }
}

export function downloadHref(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

export function downloadText(content: string, type: string, filename: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  downloadHref(url, filename);
  // Safari cancels the download if the address goes away at once.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

const xml: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => xml[character]);

/** Prints an HTML page on its own, without the site around it. */
export function printHtml(html: string) {
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  frame.title = "Print";
  frame.onload = () => {
    const page = frame.contentWindow;
    if (!page) return;
    page.onafterprint = () => frame.remove();
    page.focus();
    page.print();
  };
  frame.srcdoc = html;
  document.body.append(frame);
}
