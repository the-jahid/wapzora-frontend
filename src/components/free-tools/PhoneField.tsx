"use client";

import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";
import { TextField } from "./ui";
import { parsePhone } from "./whatsapp";
import styles from "./FreeTools.module.css";

type Check = { digits: string; text: string; valid: boolean };

/** Reads the number back with its country, so a missing or wrong country code shows before the link is shared. */
function usePhoneCheck(digits: string) {
  const [check, setCheck] = useState<Check | null>(null);
  useEffect(() => {
    if (!digits) return;
    let current = true;
    // Loaded once there's a number to check: the country tables are most of the tool's size.
    void import("libphonenumber-js/min").then(({ parsePhoneNumberFromString }) => {
      if (!current) return;
      const phone = parsePhoneNumberFromString(`+${digits}`);
      const country = phone?.country && new Intl.DisplayNames(["en"], { type: "region" }).of(phone.country);
      setCheck({
        digits,
        text: [phone?.formatInternational() ?? `+${digits}`, country].filter(Boolean).join(", "),
        valid: phone?.isValid() ?? false,
      });
    });
    return () => {
      current = false;
    };
  }, [digits]);
  return check?.digits === digits ? check : null;
}

export function PhoneField({
  value,
  onChange,
  label = "WhatsApp number",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const [left, setLeft] = useState(false);
  const { digits, error } = parsePhone(value);
  const check = usePhoneCheck(digits);
  const doubtful = check && !check.valid;

  return (
    <TextField
      label={label}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="+1 555 010 0200"
      value={value}
      onChange={onChange}
      onBlur={() => setLeft(true)}
      error={left ? (error ?? (doubtful ? `${check.text} doesn't look like a complete number. Check the country code and digits.` : undefined)) : undefined}
      hint={
        check?.valid ? (
          <span className={`${styles.ok} notranslate`}>
            <CircleCheck size={15} aria-hidden="true" /> {check.text}
          </span>
        ) : (
          "Include the country code."
        )
      }
    />
  );
}
