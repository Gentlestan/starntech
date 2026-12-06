
import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/router";
import type { PowerStationModel } from "./types";

type PowerStationOrderFormProps = {
  model: PowerStationModel;
};

const nigerianStates = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

export default function PowerStationOrderForm({
  model,
}: PowerStationOrderFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryState, setDeliveryState] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [acknowledgedPanelExclusion, setAcknowledgedPanelExclusion] =
  useState(false);

  const [showPaymentConfirmation, setShowPaymentConfirmation] =
    useState(false);
  const [confirmedFullPayment, setConfirmedFullPayment] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isPayOnDeliveryAvailable =
  deliveryState === "FCT" ||
  deliveryState === "Lagos" ||
  deliveryState === "Rivers";

  const canSubmit =
    customerName.trim() &&
    customerPhone.trim() &&
    deliveryState &&
    deliveryCity.trim() &&
    deliveryAddress.trim() &&
    model.price !== null &&
    model.price > 0 &&
    acknowledgedPanelExclusion;

 const submitOrder = async (paymentConfirmed = confirmedFullPayment) => {
    if (isSubmitting || !canSubmit) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderType: "powerStation",
          modelId: model.id,
          quantity,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          deliveryState,
          deliveryCity: deliveryCity.trim(),
          deliveryAddress: deliveryAddress.trim(),
          additionalNotes: additionalNotes.trim(),
          confirmedFullPayment: paymentConfirmed,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit your order. Please try again."
        );
      }

      await router.push({
       pathname: "/gadgets/thank-you",
        query: {
        product: "powerStation",
        model: model.id,
        state: deliveryState,
        quantity: String(quantity),
        value: String(
        data.orderTotal ??
        (model.price !== null ? model.price * quantity : 0)
        ),
        },
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting || !canSubmit) return;

    if (!isPayOnDeliveryAvailable && !confirmedFullPayment) {
      setShowPaymentConfirmation(true);
      return;
    }

    submitOrder();
  };

 const handlePaymentConfirmation = () => {
  setConfirmedFullPayment(true);
  setShowPaymentConfirmation(false);
  submitOrder(true);
};

  return (
    <section
      id="order-form"
      className="scroll-mt-24 bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Order Your {model.name}
          </h2>
          <p className="mt-3 text-gray-600">
            Complete the form below and we'll contact you to confirm your
            order and delivery details.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-5 md:p-7">
            <h3 className="text-lg font-semibold text-gray-900">
              Order Summary
            </h3>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-gray-900">{model.name}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {model.outputWatts}W inverter output ·{" "}
                  {model.batteryCapacityWh.toLocaleString("en-NG")}Wh battery
                </p>
                <div className="mt-2 flex items-center gap-2">
                <label
                    htmlFor="order-quantity"
                    className="text-sm text-gray-600"
                >
                    Quantity:
                </label>

                <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="rounded-md border px-3 py-1 disabled:opacity-40"
                >
                    −
                </button>

                <span className="min-w-6 text-center font-medium">
                    {quantity}
                </span>

                <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="rounded-md border px-3 py-1"
                >
                    +
                </button>
                </div>
                </div>
              </div>

              <p className="shrink-0 text-lg font-bold text-gray-900">
                {model.price !== null
                ? formatNaira(model.price * quantity)
                : "Price unavailable"}
              </p>
            </div>
          </div>

          <div className="border-b border-amber-200 bg-amber-50 p-5 md:p-7">
          <h3 className="font-bold text-amber-900">
            IMPORTANT: SOLAR PANEL NOT INCLUDED
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-800">
            The displayed price is for the power station only. You will need to
            purchase a compatible solar panel separately if you intend to charge it
            using solar energy.
          </p>

          <p className="mt-2 text-sm leading-6 text-gray-800">
            Starntech can recommend an appropriate panel for your power station.
          </p>

          <p className="mt-2 text-sm leading-6 text-gray-800">
            <strong>For customers in Abuja FCT:</strong> We can also supply a
            suitable solar panel and arrange installation if required. Panel and
            installation costs are quoted separately.
          </p>
        </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-5 p-5 md:p-7"
          >
            <div className="rounded-lg border border-gray-200 bg-white p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={acknowledgedPanelExclusion}
                onChange={(event) =>
                  setAcknowledgedPanelExclusion(event.target.checked)
                }
                required
                className="mt-1 h-4 w-4 shrink-0 accent-blue-700"
              />
              <span className="text-sm leading-6 text-gray-700">
              I understand that the displayed price covers the power station only.
              A compatible solar panel is not included and must be purchased
              separately if I intend to charge the power station using solar energy.
            </span>
            </label>
          </div>
            <div>
              <label
                htmlFor="power-customer-name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                id="power-customer-name"
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
                autoComplete="name"
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="power-customer-phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Phone Number
              </label>
              <input
                id="power-customer-phone"
                type="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                required
                autoComplete="tel"
                placeholder="Enter your active phone number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="power-delivery-state"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Delivery State
              </label>
              <select
                id="power-delivery-state"
                value={deliveryState}
                onChange={(event) => {
                  setDeliveryState(event.target.value);
                  setConfirmedFullPayment(false);
                }}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select your state</option>
                {nigerianStates.map((state) => (
                  <option key={state} value={state}>
                    {state === "FCT" ? "Abuja (FCT)" : state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="power-delivery-city"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                City / Town
              </label>
              <input
                id="power-delivery-city"
                type="text"
                value={deliveryCity}
                onChange={(event) => setDeliveryCity(event.target.value)}
                required
                placeholder="Enter your city or town"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="power-delivery-address"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Complete Delivery Address
              </label>
              <textarea
                id="power-delivery-address"
                value={deliveryAddress}
                onChange={(event) => setDeliveryAddress(event.target.value)}
                required
                rows={3}
                placeholder="Enter your street address and any useful directions"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="power-additional-notes"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Additional Notes (Optional)
              </label>
              <textarea
                id="power-additional-notes"
                value={additionalNotes}
                onChange={(event) => setAdditionalNotes(event.target.value)}
                rows={2}
                placeholder="Any additional delivery information?"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {deliveryState && (
              <div
                className={`rounded-xl border p-4 ${
                  isPayOnDeliveryAvailable
                    ? "border-green-200 bg-green-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <h4 className="font-semibold text-gray-900">
                  Payment Arrangement
                </h4>

                {isPayOnDeliveryAvailable ? (
                <p className="mt-2 text-sm text-gray-700">
                  Pay on Delivery is available in eligible areas of{" "}
                  {deliveryState === "FCT"
                    ? "Abuja"
                    : deliveryState === "Lagos"
                      ? "Lagos"
                      : "Rivers State"},
                  subject to delivery-area and address confirmation.
                </p>
              ) : (
                <p className="mt-2 text-sm text-gray-700">
                  Full payment by bank transfer is required before dispatch
                  for orders outside Abuja, Lagos and Rivers State.
                </p>
              )}
              </div>
            )}

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/payment/opay-shieldpay.webp"
                  alt="OPay Shield Pay"
                  className="h-12 w-12 rounded-lg bg-white object-contain p-1"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    OPay Shield Pay
                  </p>
                  <p className="text-sm font-medium text-amber-700">
                    Coming Soon — Not Yet Available
                  </p>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                This payment option is not currently available for orders.
              </p>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={!canSubmit || isSubmitting}
              className="w-full rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Submitting Your Order..." : "Submit Order"}
            </button>

            <p className="text-center text-xs text-gray-500">
              Your order will be submitted for confirmation. Delivery
              arrangements will be confirmed with you.
            </p>
          </form>
        </div>
      </div>

      {showPaymentConfirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="power-payment-confirmation-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3
              id="power-payment-confirmation-title"
              className="text-xl font-bold text-gray-900"
            >
              Payment Confirmation
            </h3>
            <p className="mt-4 text-sm leading-6 text-gray-600">
              Orders delivered outside Abuja FCT, Lagos and Rivers State
              require full payment by bank transfer before dispatch.
            </p>

            <p className="mt-3 text-sm font-semibold text-gray-800">
              Do you agree to this payment arrangement?
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handlePaymentConfirmation}
                disabled={isSubmitting}
                className="flex-1 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
              >
                YES, I AGREE
              </button>

              <button
                type="button"
                onClick={() => setShowPaymentConfirmation(false)}
                disabled={isSubmitting}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                NO, CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
