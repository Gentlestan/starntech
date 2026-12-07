
import Link from "next/link";
import { useRouter } from "next/router";

export default function ThankYouPage() {
const router = useRouter();
const isColar1000 = router.query.product === "colar1000";
const isPowerStation = router.query.product === "powerStation";
const isSolarFan = router.query.product === "solarFan";

const orderQuantity =
  typeof router.query.quantity === "string" &&
  Number.isSafeInteger(Number(router.query.quantity)) &&
  Number(router.query.quantity) >= 1
    ? Number(router.query.quantity)
    : 1;

const orderTotal =
  typeof router.query.value === "string" &&
  Number.isFinite(Number(router.query.value)) &&
  Number(router.query.value) > 0
    ? Number(router.query.value)
    : null;

const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

const isPowerStationPayOnDelivery =
router.query.state === "FCT" || router.query.state === "Lagos";

const powerStationModels: Record<string, string> = {
  neo: "Colar1000 Neo",
  pro: "Colar1000 Pro",
  plus: "Colar1000 Plus",
};

const selectedPowerStation =
  typeof router.query.model === "string"
    ? powerStationModels[router.query.model]
    : undefined;

const productName = isPowerStation
  ? selectedPowerStation || "Colar1000 Power Station"
  : isSolarFan
    ? "ColarHome Solar Rechargeable Fan"
    : isColar1000
      ? "Colar1000 Solar Power Station"
      : "V380 Max 4G Solar Security Camera";

const orderLink = isSolarFan
  ? "/gadgets/colarhome-solar-rechargeable-fan"
  : isPowerStation
    ? "/gadgets/solar-products"
    : isColar1000
      ? "/gadgets/solar-solutions/colar1000"
      : "/gadgets/v380-solar-camera";

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white border border-gray-100 rounded-2xl shadow-sm p-7 md:p-10 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center text-3xl mb-5">
          ✓
        </div>

        <p className="text-green-700 font-semibold text-sm">
          Order Request Received
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
          Thank You for Your Order!
        </h1>

       <p className="text-gray-700 mt-4 leading-7 max-w-lg mx-auto">
        Your request for <strong>{productName}</strong> has been received.
        We will contact you shortly to confirm your order and delivery details before dispatch.
      </p>

      {isPowerStation && (
        <div className="max-w-md mx-auto mt-5 rounded-xl border border-gray-200 p-4 text-left">
          <p className="font-semibold text-gray-900 mb-3">
            Order Summary
          </p>

          <div className="flex justify-between gap-4 text-sm text-gray-600">
            <span>Quantity</span>
            <span className="font-medium text-gray-900">
              {orderQuantity} {orderQuantity === 1 ? "unit" : "units"}
            </span>
          </div>

          {orderTotal !== null && (
            <div className="flex justify-between gap-4 mt-2 text-sm">
              <span className="text-gray-600">Order Total</span>
              <span className="font-bold text-gray-900">
                {formatNaira(orderTotal)}
              </span>
            </div>
          )}
        </div>
      )}

        <div className="max-w-md mx-auto mt-7 bg-white border border-green-100 rounded-xl p-5 text-left">
          <p className="font-semibold text-gray-900 mb-4">
            What happens next?
          </p>

          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex gap-3">
              <span className="text-green-700 font-bold">1.</span>
              <span>We contact you to confirm your order.</span>
            </div>

            <div className="flex gap-3">
              <span className="text-green-700 font-bold">2.</span>
              <span>We confirm your delivery location and details.</span>
            </div>

            <div className="flex gap-3">
              <span className="text-green-700 font-bold">3.</span>
              <span>Your order is prepared and dispatched.</span>
            </div>

            <div className="flex gap-3">
            <span className="text-green-700 font-bold">4.</span>
            <span>
            {isPowerStation
              ? isPowerStationPayOnDelivery
                ? "Pay on Delivery is available in eligible areas of Abuja and Lagos, subject to delivery-area and address confirmation."
                : "Full payment by bank transfer is required before dispatch."
              : isSolarFan
            ? "You pay when your solar fan is delivered. Free nationwide delivery applies."
            : isColar1000
              ? "We confirm your payment and delivery arrangement based on your location."
              : "You pay when your order is delivered."}
          </span>
          </div>
          </div>
        </div>

        <Link
        href={orderLink}
        className="inline-block mt-7 text-green-700 font-medium text-sm hover:underline"
      >
        Place another order
      </Link>
      </div>
    </main>
  );
}
