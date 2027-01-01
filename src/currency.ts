// A fictional currency, not an exchange-rate conversion. The diagonal single
// strike visually distinguishes Sude Lirası from a dollar sign.
export const CURRENCY_NAME = "Sude Lirası";
export const CURRENCY_CODE = "SL";
export const CURRENCY_SYMBOL = "S\u0338";
export const START_BALANCE = 1000;
export const SUPPORT_FLOOR = 45;
export const money = (n: number) => n.toLocaleString("tr-TR") + " " + CURRENCY_SYMBOL;
// Only migrate the display of historic automatically generated money lines.
// User-authored journal pages and other prose stay untouched.
export const historicalMoney = (text: string) =>
  text.replace(/(\d)\s*\u20ba/g, "$1 " + CURRENCY_SYMBOL);
