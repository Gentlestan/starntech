
export default function PaymentArrangement() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            Shop with Confidence
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
            Your Payment Arrangement
          </h2>

          <p className="text-gray-600 leading-7 mt-4">
            We want you to feel confident when ordering your power
            station from Starntech. Here are the payment arrangements
            available for different locations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="rounded-3xl border border-green-200 bg-green-50 p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-green-800">
              Abuja and Lagos
            </p>

            <h3 className="text-2xl font-extrabold text-gray-950 mt-3">
              Pay on Delivery
            </h3>

            <p className="text-gray-700 leading-7 mt-3">
              Pay when your order arrives, subject to delivery-area
              and address confirmation.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-gray-600">
              Other States
            </p>

            <h3 className="text-2xl font-extrabold text-gray-950 mt-3">
              Full Payment Before Dispatch
            </h3>

            <p className="text-gray-700 leading-7 mt-3">
              Orders outside Abuja and Lagos require full payment
              before dispatch.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 p-7 md:p-8 mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
           <div className="w-14 h-14 shrink-0 rounded-2xl bg-white border border-gray-100 flex items-center justify-center p-2">
            <img
                src="/images/payment/opay-shieldpay.webp"
                alt="OPay Shield Pay"
                className="w-full h-full object-contain"
            />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-extrabold text-gray-950">
                  OPay Shield Pay
                </h3>

                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  Coming Soon
                </span>
              </div>

              <p className="text-gray-600 leading-7 mt-2">
                An additional way to pay with greater confidence.
                Your payment is held by OPay while the agreed order
                fulfilment conditions are completed.
              </p>

              <p className="text-sm text-gray-500 mt-3">
                Coming soon. Subject to OPay availability and
                Starntech activation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
