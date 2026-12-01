
import Head from "next/head";
import Link from "next/link";
import PowerStationBenefits from "./PowerStationBenefits";
import WhyBuyFromStarntech from "./WhyBuyFromStarntech";
import PowerStationOrderCTA from "./PowerStationOrderCTA";
import PaymentArrangement from "./PaymentArrangement";
import PowerStationOrderForm from "./PowerStationOrderForm";
import PowerStationStickyOrderButton from "./PowerStationStickyOrderButton";
import PowerStationFAQ from "./PowerStationFAQ";
import PowerStationFreezerSection from "./PowerStationFreezerSection";
import { colar1000PlusFreezers } from "./freezerData";

import type { PowerStationModel } from "./types";

type PowerStationLandingTemplateProps = {
  model: PowerStationModel;
};

export default function PowerStationLandingTemplate({
  model,
}: PowerStationLandingTemplateProps) {
  return (
    <>
      <Head>
        <title>{`${model.name} | Starntech`}</title>
        <meta
          name="description"
          content={model.description}
        />
      </Head>

      <main className="bg-white">
        {/* Product Hero */}
        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-green-700">
                Starntech Solar Power Stations
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-950 mt-4">
                {model.name}
              </h1>

              <p className="text-lg text-gray-600 leading-8 mt-5">
                {model.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="rounded-2xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">
                    Inverter Output
                  </p>
                  <p className="text-2xl font-extrabold text-gray-950 mt-2">
                    {model.outputWatts}W
                  </p>
                </div>
                

                <div className="rounded-2xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">
                    Battery Capacity
                  </p>
                  <p className="text-2xl font-extrabold text-gray-950 mt-2">
                    {model.batteryCapacityWh}Wh
                  </p>
                </div>
              </div>
               <PowerStationOrderCTA model={model} variant="hero" />
            </div>

            <div>
            {model.images[0] && (
                <div className="rounded-3xl bg-gray-50 p-5">
                <img
                    src={model.images[0]}
                    alt={`${model.name} main product view`}
                    className="w-full h-80 object-contain"
                />
                </div>
            )}

            {model.images.length > 1 && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                {model.images.slice(1).map((image, index) => (
                    <div
                    key={`${image}-${index}`}
                    className="rounded-2xl bg-gray-50 p-3"
                    >
                    <img
                        src={image}
                        alt={`${model.name} product view ${index + 2}`}
                        className="w-full h-24 object-contain"
                    />
                    </div>
                ))}
                </div>
            )}
            </div>

          </div>
        </section>

        <PowerStationBenefits model={model} />
        

        {/* Technical Specifications */}
        <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-5">
            <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-green-700">
                Know Your Power Station
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
                {model.name} Technical Specifications
            </h2>

            <p className="text-gray-600 leading-7 mt-4">
                Understand the key specifications before deciding whether
                this power station is suitable for your appliances.
            </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <p className="text-sm text-gray-500">Rated Inverter Output</p>
                <p className="text-3xl font-extrabold text-gray-950 mt-3">
                {model.outputWatts}W
                </p>
                <p className="text-sm text-gray-600 mt-2">
                Maximum rated power output.
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <p className="text-sm text-gray-500">Battery Capacity</p>
                <p className="text-3xl font-extrabold text-gray-950 mt-3">
                {model.batteryCapacityWh}Wh
                </p>
                <p className="text-sm text-gray-600 mt-2">
                Stored energy available to power your appliances.
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <p className="text-sm text-gray-500">Battery Chemistry</p>
                <p className="text-3xl font-extrabold text-gray-950 mt-3">
                {model.batteryChemistry}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                Rechargeable lithium battery technology.
                </p>
            </div>
            </div>

            {model.recommendedLoadWatts && (
            <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 md:p-8">
                <p className="font-bold text-green-800">
                Starntech Recommended Everyday Load
                </p>

                <p className="text-3xl font-extrabold text-gray-950 mt-2">
                Around {model.recommendedLoadWatts}W or less
                </p>

                <p className="text-gray-700 leading-7 mt-3">
                This is our recommended everyday usage guidance.
                It is below the inverter's rated output to leave
                some operating headroom.
                </p>
            </div>
            )}

            <div className="mt-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-extrabold text-gray-950">
                Understanding Watts and Watt-hours
            </h3>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                <h4 className="font-bold text-gray-950">Watts (W)</h4>
                <p className="text-gray-600 leading-7 mt-2">
                    Watts measure how much power your appliances
                    consume at a particular time. The inverter's
                    rated output determines the combined power
                    the unit can supply at once.
                </p>
                </div>

                <div>
                <h4 className="font-bold text-gray-950">Watt-hours (Wh)</h4>
                <p className="text-gray-600 leading-7 mt-2">
                    Watt-hours measure stored energy. Battery
                    capacity, appliance consumption and conversion
                    losses all influence how long your power station
                    can provide backup.
                </p>
                </div>
            </div>
            </div>
        </div>
        </section>
        {/* Dedicated Freezer Backup — Colar1000 Plus only */}
        {model.id === "plus" && (
          <PowerStationFreezerSection
            model={model}
            freezers={colar1000PlusFreezers}
          />
        )}

{/* Appliance Combinations */}
{model.loadExamples && model.loadExamples.length > 0 && (
  <section className="py-16 md:py-20 bg-white">
    <div className="max-w-6xl mx-auto px-5">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-sm font-bold uppercase tracking-widest text-green-700">
          Practical Appliance Guide
        </p>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
          What Can You Run Together?
        </h2>

        <p className="text-gray-600 leading-7 mt-4">
          These examples show how different appliances can
          be combined. Actual wattage varies by appliance
          model, so always check the electrical rating label.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {model.loadExamples.map((example, index) => {
          const totalWatts = example.appliances.reduce(
            (total, appliance) =>
              total + appliance.watts * appliance.quantity,
            0
          );

          return (
            <div
              key={`${example.title}-${index}`}
              className="rounded-3xl border border-gray-200 p-6 md:p-8"
            >
              <h3 className="text-xl font-extrabold text-gray-950">
                {example.title}
              </h3>

              {example.description && (
                <p className="text-gray-600 mt-2">
                  {example.description}
                </p>
              )}

              <div className="mt-5 space-y-3">
                {example.appliances.map((appliance, applianceIndex) => (
                  <div
                    key={`${appliance.name}-${applianceIndex}`}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-gray-700">
                      {appliance.quantity} × {appliance.name}
                    </span>

                    <span className="font-semibold text-gray-950">
                      {appliance.watts * appliance.quantity}W
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-5 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-950">
                  Combined Load
                </span>

                <span className="text-2xl font-extrabold text-green-700">
                  {totalWatts}W
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-sm text-gray-500 leading-6 mt-6">
        These wattages are illustrative. Actual appliance
        consumption varies by model, size and operating
        condition. Motor-driven appliances and equipment
        with high starting requirements need additional
        compatibility checks.
      </p>
    </div>
  </section>
)}

<PowerStationOrderCTA model={model} variant="mid" />

    {/* Load Calculation Video */}
    {model.loadCalculationVideoUrl && (
    <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            Learn Before You Buy
        </p>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
            Want to Know What Your Power Station Can Run and for How Long?
        </h2>

        <p className="text-gray-600 leading-7 mt-5">
            Watch our video to understand how to calculate
            the combined wattage of your appliances and estimate
            how long your power station may provide backup.
        </p>

        <a
            href={model.loadCalculationVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-green-700 text-white font-bold px-8 py-4 mt-7 hover:bg-green-800 transition"
        >
            Watch the Load Calculation Video
        </a>
        </div>
    </section>
    )}


        {/* Payment Information */}
        <PaymentArrangement />

        <WhyBuyFromStarntech />

        {/* Frequently Asked Questions */}
        <PowerStationFAQ model={model} />
        <PowerStationOrderCTA model={model} variant="final" />
        <PowerStationOrderForm model={model} />
        <PowerStationStickyOrderButton />

        <div className="max-w-7xl mx-auto px-5 py-8">
          <Link
            href="/gadgets/solar-products"
            className="text-green-700 font-semibold hover:underline"
          >
            ← Back to Solar Power Stations
          </Link>
        </div>
      </main>
    </>
  );
}
