import { SePayPgClient } from "sepay-pg-node";
import { renderToString } from "react-dom/server";
import { TestPayment } from "./test";
Bun.serve({
  async fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/") {
      const client = new SePayPgClient({
        env: "sandbox",
        merchant_id: Bun.env.MERCHANT_ID ?? "",
        secret_key: Bun.env.SECRET_KEY ?? "",
      });
      const checkoutUrl = client.checkout.initCheckoutUrl();

      const checkoutFormfields = client.checkout.initOneTimePaymentFields({
        operation: "PURCHASE",
        //payment_method: 'CARD' | 'BANK_TRANSFER' | 'NAPAS_BANK_TRANSFER',
        order_invoice_number: "test12",
        order_amount: 10000,
        currency: "VND",
        order_description: "test",
        //customer_id: "customer-123",
        // success_url: "https://example.com/success",
        // error_url: "https://example.com/error",
        // cancel_url?: string,
        // custom_data?: string,
      });
      console.log(checkoutFormfields);
      const html = renderToString(
        <TestPayment
          checkoutUrl={checkoutUrl}
          checkoutFormfields={checkoutFormfields}
        />,
      );
      return new Response(html, {
        headers: { "Content-Type": "text/html;charset=utf-8" },
      });
    } else {
      return new Response("Not Found", {
        status: 404,
      });
    }
  },
  port: 3000,
});
console.table([{ Url: "http://localhost:3000" }], ["Url"]);
