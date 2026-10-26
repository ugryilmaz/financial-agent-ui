import { env } from "../../config/env.js";

export async function fetchSecData(url: string): Promise<unknown> {
  if (!env.SEC_CONTACT_EMAIL) {
    throw "Contact mail tanımlı değil";
  }

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": `(contact: ${env.SEC_CONTACT_EMAIL})`,
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`SEC API isteği başarısız oldu: HTTP ${response.status}`);
  }

  const data: unknown = await response.json();

  return data;
}
