// Shared (client + server) validation for the 2-field registration form (spec: trial-registration).
export interface RegistrationInput { name: string; phone: string }

/** Accepts 0xxxxxxxxx or +84xxxxxxxxx (spaces, dots, dashes allowed) → normalized 0xxxxxxxxx. */
export function normalizeVnPhone(raw: string): string | null {
  const s = raw.replace(/[\s.\-()]/g, "");
  const m = /^(?:\+?84|0)(3|5|7|8|9)(\d{8})$/.exec(s);
  return m ? `0${m[1]}${m[2]}` : null;
}

export function validateRegistration(input: { name: string; phone: string }) {
  const name = input.name.trim().replace(/\s+/g, " ");
  const phone = normalizeVnPhone(input.phone);
  const errors: { name?: true; phone?: true } = {};
  if (name.length < 1 || name.length > 60) errors.name = true;
  if (!phone) errors.phone = true;
  return { ok: !errors.name && !errors.phone, errors, value: { name, phone: phone ?? "" } as RegistrationInput };
}

export interface RegistrationState {
  status: "idle" | "success" | "error";
  fieldErrors?: { name?: true; phone?: true };
  values?: { name: string; phone: string };
}
