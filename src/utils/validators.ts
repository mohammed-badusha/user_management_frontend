const allowedCountryCodes = ["+91", "+1", "+44", "+971", "+966", "+61", "+65"];

export function isValidEmail(email: string) {
  const v = email.trim();


  const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return emailRegex.test(v);
}


export function isValidPhone(phone: string) {
  const v = phone.trim();

  if (!/^\+[1-9]\d{6,14}$/.test(v)) return false;

  return allowedCountryCodes.some((cc) => v.startsWith(cc));
}
