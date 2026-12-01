
import type { PowerStationModel } from "./types";

type FreezerModel = {
  name: string;
  model: string;
  capacity: string;
  power?: string;
  energyConsumption?: string;
  imageSrc: string;
  imageAlt: string;
};

export type PowerStationFreezerSectionProps = {
  model: PowerStationModel;
  freezers: FreezerModel[];
};

export default function PowerStationFreezerSection({
  model,
  freezers,
}: PowerStationFreezerSectionProps) {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            Dedicated Freezer Backup for Businesses
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
            Power a Selected Inverter Freezer with {model.name}
          </h2>

          <p className="text-gray-600 leading-8 mt-5">
            With its {model.outputWatts}W rated inverter output and{" "}
            {model.batteryCapacityWh.toLocaleString()}Wh battery capacity,
            the {model.name} can serve as a dedicated backup option for a
            selected, compatible inverter chest freezer.
          </p>

          <p className="text-gray-600 leading-8 mt-3">
            This arrangement is intended for businesses that want to use
            the power station exclusively for their freezer, without
            connecting other appliances at the same time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-12 max-w-5xl mx-auto">
          {freezers.map((freezer) => (
            <div
              key={freezer.model}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm"
            >
              <div className="h-64 bg-white flex items-center justify-center p-5">
                <img
                  src={freezer.imageSrc}
                  alt={freezer.imageAlt}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>

              <div className="p-6 md:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Selected inverter freezer
                </p>

                <h3 className="text-xl font-extrabold text-gray-950 mt-3">
                  {freezer.name}
                </h3>

                <p className="text-gray-600 mt-2">
                  Model: {freezer.model}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">Capacity</p>
                    <p className="font-extrabold text-gray-950 mt-1">
                      {freezer.capacity}
                    </p>
                  </div>

                  {freezer.power && (
                    <div className="rounded-xl bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">Rated power</p>
                      <p className="font-extrabold text-gray-950 mt-1">
                        {freezer.power}
                      </p>
                    </div>
                  )}

                  {freezer.energyConsumption && (
                    <div className="rounded-xl bg-gray-50 p-4 col-span-2">
                      <p className="text-xs text-gray-500">
                        Stated energy consumption
                      </p>
                      <p className="font-extrabold text-gray-950 mt-1">
                        {freezer.energyConsumption}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl bg-green-950 text-white p-7 md:p-9 mt-10">
          <h3 className="text-xl md:text-2xl font-extrabold">
            Dedicated Backup for Your Freezer Business
          </h3>

          <p className="text-green-100 leading-8 mt-4">
            The {model.name} is intended to power one selected compatible
            inverter freezer as its dedicated load. Do not connect other
            appliances alongside the freezer under this arrangement.
          </p>

          <p className="text-green-100 leading-8 mt-3">
            Actual backup time depends on the freezer's energy consumption,
            compressor operation and operating conditions. The battery
            capacity determines the stored energy available, while the
            inverter rating determines the power it can supply.
          </p>

          <p className="text-green-100 leading-8 mt-3">
            Check the freezer's electrical requirements and startup
            characteristics before use to confirm compatibility.
          </p>
        </div>

        <div className="text-center mt-10">
          <a
            href="#order-form"
            className="inline-block w-full sm:w-auto rounded-xl bg-green-700 hover:bg-green-800 text-white font-extrabold text-center px-10 py-4 transition"
          >
            Order {model.name}
          </a>
        </div>
      </div>
    </section>
  );
}
