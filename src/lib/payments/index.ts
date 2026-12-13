import { dlocalProvider } from "./dlocal";
import { paddleProvider } from "./paddle";
import type { PaymentProvider, PaymentProviderName } from "./types";

export function getPaymentProviderName(): PaymentProviderName {
  const v = (process.env.PAYMENT_PROVIDER || "paddle").toLowerCase();
  return v === "dlocal" ? "dlocal" : "paddle";
}

export function getPaymentProvider(): PaymentProvider {
  return getPaymentProviderName() === "dlocal" ? dlocalProvider : paddleProvider;
}

export { paddleProvider, dlocalProvider };
