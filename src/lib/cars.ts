export interface CarSpec {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: string;
  priceValue: number;
  category: string;
  engine: string;
  horsepower: number;
  torque: string;
  transmission: string;
  drivetrain: string;
  fuelType: string;
  mpg: string;
  acceleration: string;
  topSpeed: string;
  seating: number;
  cargo: string;
  weight: string;
  colors: CarColor[];
  features: string[];
  safetyRating: number;
  description: string;
  highlights: string[];
}

export interface CarColor {
  name: string;
  hex: string;
  gradient: string;
}

export const CARS: CarSpec[] = [
  {
    id: "civic-2025",
    name: "Civic Sedan",
    brand: "Honda",
    year: 2025,
    price: "$24,950",
    priceValue: 24950,
    category: "Compact Sedan",
    engine: "1.5L Turbocharged I4",
    horsepower: 180,
    torque: "177 lb-ft",
    transmission: "CVT",
    drivetrain: "FWD",
    fuelType: "Gasoline",
    mpg: "31 city / 40 hwy",
    acceleration: "0-60 in 7.5s",
    topSpeed: "137 mph",
    seating: 5,
    cargo: "14.8 cu ft",
    weight: "2,877 lbs",
    colors: [
      { name: "Lunar Silver", hex: "#A8B1B5", gradient: "linear-gradient(135deg, #A8B1B5, #7A858A)" },
      { name: "Crystal Black", hex: "#1A1A2E", gradient: "linear-gradient(135deg, #1A1A2E, #0D0D1A)" },
      { name: "Rallye Red", hex: "#C62828", gradient: "linear-gradient(135deg, #C62828, #8E0000)" },
      { name: "Aegean Blue", hex: "#1565C0", gradient: "linear-gradient(135deg, #1565C0, #0D47A1)" },
    ],
    features: [
      "Honda Sensing Suite",
      "7-inch Touchscreen",
      "Apple CarPlay & Android Auto",
      "Adaptive Cruise Control",
      "Lane Keeping Assist",
      "LED Headlights",
      "Multi-angle Rearview Camera",
      "Remote Engine Start",
    ],
    safetyRating: 5,
    description: "The Honda Civic delivers an exceptional blend of efficiency, performance, and technology. With its turbocharged engine and refined CVT, it offers spirited driving while maintaining excellent fuel economy.",
    highlights: ["Best-in-class fuel economy", "Top Safety Pick+", "10-year powertrain reliability"],
  },
  {
    id: "camry-2025",
    name: "Camry",
    brand: "Toyota",
    year: 2025,
    price: "$28,855",
    priceValue: 28855,
    category: "Mid-Size Sedan",
    engine: "2.5L Dynamic Force I4 + Hybrid",
    horsepower: 225,
    torque: "163 lb-ft",
    transmission: "eCVT",
    drivetrain: "FWD / AWD",
    fuelType: "Hybrid",
    mpg: "51 city / 53 hwy",
    acceleration: "0-60 in 7.2s",
    topSpeed: "130 mph",
    seating: 5,
    cargo: "15.1 cu ft",
    weight: "3,572 lbs",
    colors: [
      { name: "Wind Chill Pearl", hex: "#E8E5E0", gradient: "linear-gradient(135deg, #E8E5E0, #C5C0B8)" },
      { name: "Midnight Black", hex: "#0A0A0A", gradient: "linear-gradient(135deg, #1A1A1A, #000000)" },
      { name: "Underground King", hex: "#2E2E3A", gradient: "linear-gradient(135deg, #2E2E3A, #1A1A24)" },
      { name: "Supersonic Red", hex: "#B71C1C", gradient: "linear-gradient(135deg, #B71C1C, #7F0000)" },
    ],
    features: [
      "Toyota Safety Sense 3.0",
      "12.3-inch Touchscreen",
      "Wireless Apple CarPlay",
      "JBL Premium Audio",
      "Panoramic Glass Roof",
      "Heated & Ventilated Seats",
      "Digital Rearview Mirror",
      "Wireless Charging Pad",
    ],
    safetyRating: 5,
    description: "The all-new Toyota Camry sets the standard for mid-size sedans with its standard hybrid powertrain, delivering exceptional fuel economy without sacrificing performance or comfort.",
    highlights: ["Standard hybrid powertrain", "Class-leading MPG", "Toyota reliability guarantee"],
  },
  {
    id: "model3-2025",
    name: "Model 3",
    brand: "Tesla",
    year: 2025,
    price: "$38,990",
    priceValue: 38990,
    category: "Electric Sedan",
    engine: "Dual Motor Electric",
    horsepower: 346,
    torque: "389 lb-ft",
    transmission: "Single-Speed",
    drivetrain: "AWD",
    fuelType: "Electric",
    mpg: "358 mi range (EPA)",
    acceleration: "0-60 in 4.0s",
    topSpeed: "145 mph",
    seating: 5,
    cargo: "23 cu ft",
    weight: "3,862 lbs",
    colors: [
      { name: "Pearl White", hex: "#F0EDE8", gradient: "linear-gradient(135deg, #F0EDE8, #D4D0C8)" },
      { name: "Solid Black", hex: "#111111", gradient: "linear-gradient(135deg, #1A1A1A, #050505)" },
      { name: "Ultra Red", hex: "#B91C1C", gradient: "linear-gradient(135deg, #DC2626, #991B1B)" },
      { name: "Quicksilver", hex: "#9CA3AF", gradient: "linear-gradient(135deg, #9CA3AF, #6B7280)" },
    ],
    features: [
      "Autopilot",
      "15.4-inch Touchscreen",
      "Full Self-Driving Capability",
      "Over-the-Air Updates",
      "Supercharger Network Access",
      "Glass Roof",
      "Premium Audio System",
      "Sentry Mode",
    ],
    safetyRating: 5,
    description: "Tesla Model 3 delivers incredible performance with zero emissions. Its minimalist interior, advanced Autopilot capabilities, and industry-leading range make it the benchmark for electric vehicles.",
    highlights: ["358-mile range", "Supercharger network", "Full self-driving ready"],
  },
  {
    id: "corolla-cross-2025",
    name: "Corolla Cross",
    brand: "Toyota",
    year: 2025,
    price: "$23,948",
    priceValue: 23948,
    category: "Compact SUV",
    engine: "2.0L Dynamic Force I4",
    horsepower: 169,
    torque: "150 lb-ft",
    transmission: "CVT",
    drivetrain: "FWD / AWD",
    fuelType: "Gasoline",
    mpg: "31 city / 33 hwy",
    acceleration: "0-60 in 8.8s",
    topSpeed: "118 mph",
    seating: 5,
    cargo: "26.5 cu ft",
    weight: "3,150 lbs",
    colors: [
      { name: "Ice Cap", hex: "#E0E4E8", gradient: "linear-gradient(135deg, #E0E4E8, #C0C8D0)" },
      { name: "Blueprint", hex: "#1E3A5F", gradient: "linear-gradient(135deg, #1E3A5F, #0F2744)" },
      { name: "Black Sand Pearl", hex: "#1C1C1E", gradient: "linear-gradient(135deg, #1C1C1E, #0A0A0C)" },
      { name: "Celestite", hex: "#8BAFC4", gradient: "linear-gradient(135deg, #8BAFC4, #6A93A8)" },
    ],
    features: [
      "Toyota Safety Sense 3.0",
      "8-inch Touchscreen",
      "Apple CarPlay & Android Auto",
      "Adaptive Cruise Control",
      "Lane Tracing Assist",
      "LED Headlights",
      "Roof Rails",
      "Smart Key System",
    ],
    safetyRating: 5,
    description: "The Corolla Cross blends sedan-like efficiency with SUV versatility. Its elevated driving position, generous cargo space, and comprehensive safety features make it perfect for daily driving.",
    highlights: ["Affordable starting price", "SUV versatility", "Proven Toyota reliability"],
  },
  {
    id: "mustang-2025",
    name: "Mustang GT",
    brand: "Ford",
    year: 2025,
    price: "$42,515",
    priceValue: 42515,
    category: "Sports Car",
    engine: "5.0L Coyote V8",
    horsepower: 480,
    torque: "418 lb-ft",
    transmission: "6-Speed Manual / 10-Speed Auto",
    drivetrain: "RWD",
    fuelType: "Gasoline",
    mpg: "16 city / 24 hwy",
    acceleration: "0-60 in 4.1s",
    topSpeed: "155 mph",
    seating: 4,
    cargo: "13.5 cu ft",
    weight: "3,832 lbs",
    colors: [
      { name: "Oxford White", hex: "#F5F5F0", gradient: "linear-gradient(135deg, #F5F5F0, #D8D8D0)" },
      { name: "Shadow Black", hex: "#0F0F0F", gradient: "linear-gradient(135deg, #1A1A1A, #000000)" },
      { name: "Race Red", hex: "#D32F2F", gradient: "linear-gradient(135deg, #D32F2F, #B71C1C)" },
      { name: "Vapor Blue", hex: "#5C9DC5", gradient: "linear-gradient(135deg, #5C9DC5, #3A7CA5)" },
    ],
    features: [
      "MagneRide Damping System",
      "12.4-inch Digital Cluster",
      "13.2-inch Touchscreen",
      "B&O Sound System",
      "Performance Package Available",
      "Brembo Brakes",
      "Active Valve Performance Exhaust",
      "Track Apps & Line Lock",
    ],
    safetyRating: 4,
    description: "The Ford Mustang GT is an American icon reborn. With its naturally aspirated 5.0L V8, available manual transmission, and aggressive styling, it delivers pure driving excitement.",
    highlights: ["480hp V8 engine", "Available manual transmission", "Iconic American muscle"],
  },
  {
    id: "bmw-3-2025",
    name: "3 Series 330i",
    brand: "BMW",
    year: 2025,
    price: "$44,450",
    priceValue: 44450,
    category: "Luxury Sedan",
    engine: "2.0L TwinPower Turbo I4",
    horsepower: 255,
    torque: "295 lb-ft",
    transmission: "8-Speed Automatic",
    drivetrain: "RWD / xDrive AWD",
    fuelType: "Gasoline",
    mpg: "26 city / 36 hwy",
    acceleration: "0-60 in 5.5s",
    topSpeed: "130 mph",
    seating: 5,
    cargo: "17 cu ft",
    weight: "3,582 lbs",
    colors: [
      { name: "Alpine White", hex: "#F2F0EB", gradient: "linear-gradient(135deg, #F2F0EB, #D5D0C8)" },
      { name: "Black Sapphire", hex: "#0C0E10", gradient: "linear-gradient(135deg, #1A1C20, #050608)" },
      { name: "Portimao Blue", hex: "#1A3A6B", gradient: "linear-gradient(135deg, #1A3A6B, #0E2244)" },
      { name: "Mineral White", hex: "#D8D2C8", gradient: "linear-gradient(135deg, #D8D2C8, #BCB5A8)" },
    ],
    features: [
      "BMW Live Cockpit Professional",
      "14.9-inch Curved Display",
      "Parking Assistant Plus",
      "Harman Kardon Surround Sound",
      "Adaptive LED Headlights",
      "Gesture Control",
      "Wireless Charging",
      "M Sport Package Available",
    ],
    safetyRating: 5,
    description: "The BMW 3 Series defines the sport sedan segment. Its perfectly balanced chassis, responsive turbocharged engine, and luxurious cabin create an unmatched driving experience.",
    highlights: ["The ultimate driving machine", "50:50 weight distribution", "iDrive 8 infotainment"],
  },
];

export function getCarById(id: string): CarSpec | undefined {
  return CARS.find((c) => c.id === id);
}

export function getCarContext(car: CarSpec): string {
  return `
Vehicle: ${car.year} ${car.brand} ${car.name}
Category: ${car.category}
Price: ${car.price}
Engine: ${car.engine}, ${car.horsepower}hp, ${car.torque}
Transmission: ${car.transmission}
Drivetrain: ${car.drivetrain}
Fuel: ${car.fuelType}
Economy: ${car.mpg}
Performance: ${car.acceleration}, Top Speed ${car.topSpeed}
Seating: ${car.seating}
Cargo: ${car.cargo}
Weight: ${car.weight}
Safety Rating: ${car.safetyRating}/5 stars
Features: ${car.features.join(", ")}
Description: ${car.description}
Key Highlights: ${car.highlights.join(", ")}
Available Colors: ${car.colors.map((c) => c.name).join(", ")}
`.trim();
}
