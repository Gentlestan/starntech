
import type { PowerStationModel } from "./types";

type PowerStationBenefitsProps = {
  model: PowerStationModel;
};

export default function PowerStationBenefits({
  model,
}: PowerStationBenefitsProps) {
  if (!model.benefits || model.benefits.length === 0) {
    return null;
  }

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose This Product?
          </h2>
          <p className="mt-4 text-gray-600">
            Discover what makes the {model.name} a practical choice for your
            power needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {model.benefits.map((benefit, index) => (
            <article
              key={`${benefit.title}-${index}`}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                  {benefit.icon}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-gray-600 leading-relaxed">
                    {benefit.summary}
                  </p>

                  <details className="mt-4 group">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-blue-700 hover:text-blue-800">
                      <span className="group-open:hidden">Read more</span>
                      <span className="hidden group-open:inline">
                        Show less
                      </span>
                    </summary>

                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {benefit.details}
                    </p>
                  </details>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
