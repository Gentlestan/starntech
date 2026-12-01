
export type PowerStationAppliance = {
  name: string;
  watts: number;
  quantity: number;
};

export type PowerStationLoadExample = {
  title: string;
  description?: string;
  appliances: PowerStationAppliance[];
};

export type PowerStationFAQItem = {
  question: string;
  answer: string;
};


export type PowerStationBenefit = {
  title: string;
  summary: string;
  details: string;
  icon: string;
};

export type PowerStationModel = {
  id: string;
  slug: string;
  name: string;
  benefits?: PowerStationBenefit[];
  description: string;

  // Product specifications
  outputWatts: number;
  batteryCapacityWh: number;
  batteryChemistry: string;

  // Pricing: null until the permanent price is confirmed
  price: number | null;

  // Product images
  images: string[];

  // Starntech usage guidance, not the manufacturer's rated limit
  recommendedLoadWatts?: number;

  // Illustrative combinations of appliances
  loadExamples?: PowerStationLoadExample[];

  // Shared educational video, where applicable
  loadCalculationVideoUrl?: string;

  // Product-specific information
  features?: string[];
  faqItems?: PowerStationFAQItem[];
};
