
import type { PowerStationModel } from "./types";

type PowerStationOrderCTAProps = {
  model: PowerStationModel;
  variant?: "hero" | "mid" | "final";
};

export default function PowerStationOrderCTA({
  model,
  variant = "mid",
}: PowerStationOrderCTAProps) {
  const orderLink = "#order-form";

  if (variant === "hero") {
    return (
      <div className="mt-8">
        <a
          href={orderLink}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 shadow-lg transition"
        >
          Order Now
        </a>

        <p className="text-sm text-gray-500 mt-3">
          Payment arrangements depend on your delivery location.
        </p>
      </div>
    );
  }

  if (variant === "final") {
    return (
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5">
          <div className="rounded-3xl bg-white border border-blue-100 p-7 md:p-12 text-center shadow-sm">
            <p className="text-sm font-extrabold uppercase tracking-widest text-blue-700">
              Ready to Order?
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-5">
              Get Your {model.name}
            </h2>

            <p className="text-lg text-gray-600 leading-8 mt-5 max-w-2xl mx-auto">
              Take the next step towards dependable backup power for your
              essential appliances.
            </p>

            <a
              href={orderLink}
              className="inline-block w-full sm:w-auto rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-center px-10 py-4 mt-8 transition"
            >
              Order Now
            </a>
            <p className="text-sm text-gray-500 mt-5 leading-6">
              Pay on Delivery is available in eligible areas of Abuja FCT,
              Lagos and Port Harcourt, subject to address confirmation.
              Other states require full payment before dispatch.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-blue-950 py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-5 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">
          Ready to Order Your {model.name}?
        </h2>

        <p className="text-blue-100 leading-7 mt-4 max-w-2xl mx-auto">
          Place your order and let us help you get started with dependable
          backup power.
        </p>

        <a
          href={orderLink}
          className="inline-block rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-extrabold px-10 py-4 mt-6 transition"
        >
          Order Now
        </a>
      </div>
    </section>
  );
}
