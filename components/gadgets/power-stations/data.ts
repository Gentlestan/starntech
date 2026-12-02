
import type { PowerStationModel } from "./types";

export const powerStationModels: Record<string, PowerStationModel> = {
  neo: {
    id: "neo",
    slug: "colar1000-neo",
    name: "Colar1000 Neo",
    description:
      "A portable solar power station with a 300W inverter output and a 1,004.8Wh LiFePO4 battery.",
    outputWatts: 300,
    batteryCapacityWh: 1004.8,
    batteryChemistry: "LiFePO4",
    price: 278000,
    images: [
      "/images/colar1000/neo-1.webp",
      "/images/colar1000/neo-2.webp",
      "/images/colar1000/neo-3.webp",
    ],
    recommendedLoadWatts: 250,
    benefits: [
  {
    title: "Practical Power for Everyday Needs",
    summary:
      "A convenient backup solution for essential appliances such as televisions, laptops, lighting and compatible fans.",
    details:
      "Ideal for people who want a practical backup option for everyday household needs without investing in a much larger power system.",
    icon: "⚡",
  },
  {
    title: "1,004.8Wh LiFePO4 Battery",
    summary:
      "A substantial battery capacity designed to store energy for your essential appliances.",
    details:
      "The LiFePO4 battery stores 1,004.8Wh of energy. Actual backup time depends on the combined wattage of connected appliances and power conversion losses.",
    icon: "🔋",
  },
  {
    title: "Keep Your Work Going",
    summary:
      "Help keep your laptop, internet equipment, lighting and other compatible work essentials running during outages.",
    details:
      "A practical option for home offices, small workspaces and everyday productivity. Check the combined power requirements of your equipment before connecting them.",
    icon: "💻",
  },
  {
    title: "300W Inverter Output",
    summary:
      "Designed to power compatible appliances with a combined load within its rated output.",
    details:
      "Starntech recommends keeping everyday usage around 250W or less to leave operating headroom. Appliances with motors or high startup requirements need additional compatibility checks.",
    icon: "🔌",
  },
],
    loadCalculationVideoUrl: "https://youtu.be/ui1FW7Ozv0c",
  },

  pro: {
    id: "pro",
    slug: "colar1000-pro",
    name: "Colar1000 Pro",
    description:
      "A portable solar power station with a 300W inverter output and a 1,004.8Wh LiFePO4 battery, featuring a modern design.",
    outputWatts: 300,
    batteryCapacityWh: 1004.8,
    batteryChemistry: "LiFePO4",
    price: 328000,
    images: [
      "/images/colar1000/pro-1.webp",
      "/images/colar1000/pro-2.webp",
      "/images/colar1000/pro-3.webp",
    ],
    recommendedLoadWatts: 250,


benefits: [
  {
    title: "Modern Design, Practical Everyday Power",
    summary:
      "A stylish power station designed to provide convenient backup for your everyday essential appliances.",
    details:
      "The Colar1000 Pro combines a modern design with practical backup power for homes, personal workspaces and small offices. It is a good option if you want essential power in a more contemporary-looking unit.",
    icon: "✨",
  },
  {
    title: "1,004.8Wh LiFePO4 Battery",
    summary:
      "Store substantial energy to help keep your essential appliances running during power interruptions.",
    details:
      "Its 1,004.8Wh LiFePO4 battery stores energy for your connected appliances. Actual backup time depends on their combined wattage, usage duration and power conversion losses.",
    icon: "🔋",
  },
  {
    title: "Keep Your Work Going",
    summary:
      "Help keep your laptop, internet equipment, lighting and other compatible work essentials running during outages.",
    details:
      "A practical backup option for home offices, small workspaces and everyday productivity. Check the combined power requirements of your equipment before connecting them.",
    icon: "💻",
  },
  {
    title: "300W Inverter Output",
    summary:
      "Power compatible appliances with a combined running load within its rated output.",
    details:
      "Starntech recommends keeping everyday usage around 250W or less to leave operating headroom. Appliances with motors or high startup requirements need additional compatibility checks.",
    icon: "🔌",
  },
],

    
    loadCalculationVideoUrl: "https://youtu.be/ui1FW7Ozv0c",
  },

  plus: {
    id: "plus",
    slug: "colar1000-plus",
    name: "Colar1000 Plus",
    description:
      "A portable solar power station with a 500W inverter output and a 1,004.8Wh LiFePO4 battery.",
    outputWatts: 500,
    batteryCapacityWh: 1004.8,
    batteryChemistry: "LiFePO4",
    price: 346000,
    images: [
      "/images/colar1000/plus-1.webp",
      "/images/colar1000/plus-2.webp",
      "/images/colar1000/plus-3.webp",
    ],
    recommendedLoadWatts: 350,

benefits: [
  {
    title: "More Power for Your Everyday Appliances",
    summary:
      "With a 500W inverter output, the Plus can support a wider range of compatible appliance combinations.",
    details:
      "It gives you more inverter output capacity than the 300W Neo and Pro, making it suitable for compatible household essentials and small-workspace equipment. Always check the combined wattage and startup requirements of your appliances.",
    icon: "⚡",
  },
  {
    title: "1,004.8Wh LiFePO4 Battery",
    summary:
      "A substantial battery capacity to help keep your essential appliances running during power interruptions.",
    details:
      "The Plus uses a 1,004.8Wh LiFePO4 battery. Remember that its higher inverter output does not mean it has a larger battery than the Neo or Pro. Actual backup time depends on the connected load and power conversion losses.",
    icon: "🔋",
  },
  {
    title: "Flexible Appliance Combinations",
    summary:
      "Run several compatible appliances together, provided their combined power requirements remain within the unit's capacity.",
    details:
      "You can combine appliances such as televisions, laptops, lighting and compatible fans. Starntech recommends keeping everyday usage around 350W or less to leave operating headroom. Appliances with motors or compressors need additional startup-power checks.",
    icon: "🔌",
  },
  {
    title: "A Practical Choice for Home and Work",
    summary:
      "Support essential household activities and compatible work equipment with a higher inverter output.",
    details:
      "The Plus can be useful for home offices, small workspaces and households that need more flexibility when using several appliances together. Check your appliance rating labels before deciding whether it meets your needs.",
    icon: "🏠",
  },
],

faqItems: [
  {
    question:
      "Can I use the Colar1000 Plus exclusively to power an inverter freezer?",
    answer:
      "Yes, the Colar1000 Plus can be used as a dedicated power source for a selected compatible inverter freezer. This arrangement is intended for the freezer alone, without connecting other appliances at the same time. Actual backup time depends on the freezer's energy consumption, compressor operation and operating conditions. Please confirm the freezer's electrical requirements and startup characteristics before use.",
  },
],

    loadCalculationVideoUrl: "https://youtu.be/ui1FW7Ozv0c",
  },


  colar2000: {
    id: "colar2000",
    slug: "colar2000",
    name: "Colar2000",
    description:
      "A portable solar power station with a 1,000W pure sine wave inverter and a 2,009.6Wh LiFePO4 battery.",
    outputWatts: 1000,
    batteryCapacityWh: 2009.6,
    batteryChemistry: "LiFePO4",
    price: 650000,
    images: [
  "/images/power-stations/colar2000-1.webp",
  "/images/power-stations/colar2000-2.webp",
  "/images/power-stations/colar2000-3.webp",
],
    features: [
      "1,000W rated inverter output",
      "2,009.6Wh LiFePO4 battery",
      "230V pure sine wave AC output",
      "450W maximum solar input",
      "12–52V solar input range",
    ],
    loadExamples: [
      {
        title: "A Combination of Household Essentials",
        description:
          "An illustrative combination of appliances with a combined running load of approximately 515W.",
        appliances: [
          { name: "Inverter Refrigerator", watts: 150, quantity: 1 },
          { name: "LED Bulbs", watts: 10, quantity: 8 },
          { name: "Laptop", watts: 65, quantity: 1 },
          { name: "Television", watts: 100, quantity: 1 },
          { name: "Ceiling Fans", watts: 60, quantity: 2 },
        ],
      },
    ],
    benefits: [
      {
        title: "More Power for Your Home",
        summary:
          "A 1,000W inverter output gives you more flexibility when powering compatible household appliances.",
        details:
          "The Colar2000 supports a wider range of appliance combinations than the Colar1000 models. Always check the combined running wattage and startup requirements before connecting appliances.",
        icon: "⚡",
      },
      {
        title: "2,009.6Wh LiFePO4 Battery",
        summary:
          "A larger battery capacity for storing energy and supporting longer backup periods.",
        details:
          "Its approximately 2kWh LiFePO4 battery stores more energy than the Colar1000 range. Actual backup time depends on appliance consumption and power conversion losses.",
        icon: "🔋",
      },
      {
        title: "Flexible Appliance Combinations",
        summary:
          "Power several compatible household and work appliances together.",
        details:
          "Combine appliances within the inverter's rated capacity. Appliances with motors and compressors require additional startup-power and compatibility checks.",
        icon: "🔌",
      },
      {
        title: "Solar Charging Support",
        summary:
          "Supports solar charging with a maximum solar input rating of 450W.",
        details:
          "Use compatible solar panels within the specified 12–52V input range and maximum solar input rating. Check panel electrical specifications before connecting.",
        icon: "☀️",
      },
    ],
    loadCalculationVideoUrl: "https://youtu.be/ui1FW7Ozv0c",
  },


};
