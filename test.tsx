export function TestPayment(prop: {
  checkoutUrl: string;
  checkoutFormfields: any;
}) {
  return (
    <html>
      <body>
        <form action={prop.checkoutUrl} method="POST">
          {Object.keys(prop.checkoutFormfields).map((field) => (
            <input
              type="hidden"
              name={field}
              value={
                prop.checkoutFormfields[
                  field as keyof typeof prop.checkoutFormfields
                ]
              }
            />
          ))}
          <button type="submit">Thanh toán</button>
        </form>
      </body>
    </html>
  );
}
