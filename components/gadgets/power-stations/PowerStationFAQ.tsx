
import { useState } from "react";
import type { PowerStationModel, PowerStationFAQItem } from "./types";

type PowerStationFAQProps = {
  model: PowerStationModel;
};

export default function PowerStationFAQ({
  model,
}: PowerStationFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const sharedFAQs: PowerStationFAQItem[] = [
    {
      question: `What can the ${model.name} power?`,
      answer: `The ${model.name} can power suitable appliances whose combined running wattage stays within its ${model.outputWatts}W inverter rating. Your actual appliance combination will depend on the wattage and starting requirements of each appliance.`,
    },
    {
    question: "What load does Starntech recommend for everyday use?",
    answer: `For the ${model.name}, Starntech recommends an everyday combined appliance load of around ${model.recommendedLoadWatts}W or less. Although the inverter is rated at ${model.outputWatts}W, we advise leaving some operating headroom rather than consistently pushing it to its maximum capacity. Avoid exceeding the rated output. We also do not recommend appliances with high starting torque or demanding startup requirements on this model.`,
        },
    {
    question: `What appliances can I use with the ${model.name}?`,
    answer: `Suitable appliances include televisions, DC fans, laptops and lighting points, among others. You can use multiple appliances simultaneously, provided their combined wattage stays around ${model.recommendedLoadWatts}W or less. The key is to calculate the total wattage of all appliances you intend to use at the same time. Watch our load-calculation video to understand how to calculate appliance load and estimate backup time: https://youtu.be/ui1FW7Ozv0c`,
    },
    {
      question: `How long will the ${model.name} last when fully charged?`,
      answer:
        "Runtime depends on the combined power consumption of your appliances, usable battery energy and conversion losses. A higher connected load generally means shorter backup time. Check your appliance ratings and use our load-calculation guide to estimate your needs.",
    },
    {
      question: "Can I run several appliances at the same time?",
      answer: `Yes, provided their combined running wattage stays within the ${model.outputWatts}W rated inverter output and their startup requirements are supported. Appliances with motors or compressors may require additional starting power.`,
    },
   {
    question: "Does a higher appliance load reduce backup time?",
    answer: `Yes. The higher the combined wattage of your connected appliances, the faster the ${model.name} uses its stored battery energy, resulting in shorter backup time. For longer backup, consider using fewer appliances or reducing your combined load. Actual runtime also depends on appliance efficiency and conversion losses.`,
    },
    
    {
      question: "Can I pay on delivery?",
      answer:
        "Pay on Delivery is available in eligible delivery areas of Abuja (FCT) and Lagos, subject to confirmation of your delivery address. Orders to other states require full payment before dispatch.",
    },
    {
      question: "What is OPay Shield Pay?",
      answer:
        "OPay Shield Pay is a payment arrangement designed to hold payment while agreed transaction conditions are being fulfilled. It is intended to provide an additional layer of confidence when paying for purchases.",
    },
    {
      question: "Can I use OPay Shield Pay to pay for my order now?",
      answer:
        "Not yet. OPay Shield Pay is marked Coming Soon on Starntech. It is not currently available as a payment option. We will update this page when Starntech has activated the service and confirmed its availability.",
    },
    {
      question: "What payment is required for orders outside Abuja and Lagos?",
      answer:
        "Customers ordering from other states are required to make full payment before their power station is dispatched.",
    },
    {
      question: "Can Starntech help me choose the right power station?",
      answer:
        "Yes. Send your appliance list, including the model numbers or photos of the electrical rating labels, to sohazulike@gmail.com. Our team can help you assess the combined load and identify a suitable power station before you order.",
    },
  ];

  const faqs = [...sharedFAQs, ...(model.faqItems ?? [])];

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            Helpful Answers
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-4">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 leading-7 mt-4">
            Find answers to common questions about the {model.name},
            appliance compatibility, backup time and ordering from
            Starntech.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={`${faq.question}-${index}`}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-5 text-left p-5 md:p-6"
                >
                  <span className="font-bold text-gray-950">
                    {faq.question}
                  </span>

                  <span
                    className={`text-2xl text-green-700 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 md:px-6 pb-6">
                    <p className="text-gray-600 leading-7">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
