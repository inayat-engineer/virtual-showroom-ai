import { NextRequest, NextResponse } from "next/server";
import { CARS, getCarContext } from "@/lib/cars";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEMO_RESPONSES: Record<string, string> = {
  default:
    "I'd be happy to help you explore our vehicles! You can ask me about any car's features, performance specs, pricing, compare models, or get my recommendation based on your needs. What would you like to know?",
  price:
    "Great question about pricing! Our lineup ranges from the affordable Toyota Corolla Cross at $23,948 to the luxurious BMW 3 Series at $44,450. The Honda Civic ($24,950) and Toyota Camry ($28,855) offer excellent value in the sedan segment, while the Tesla Model 3 ($38,990) and Ford Mustang GT ($42,515) deliver premium performance. Would you like financing details for any of these?",
  compare:
    "Let me compare these for you! The Honda Civic (180hp, $24,950) is perfect for efficiency-focused buyers with 40 mpg highway. The Toyota Camry (225hp, $28,855) adds more space and a standard hybrid. If you want electric, the Tesla Model 3 (346hp, $38,990) offers 358 miles of range. For pure excitement, the Mustang GT (480hp, $42,515) can't be beat. What matters most to you — fuel economy, performance, or value?",
  recommend:
    "Based on overall value, I'd recommend the Toyota Camry Hybrid — it offers the best combination of fuel economy (51/53 mpg), reliability, comfort, and features at $28,855. If budget is tight, the Honda Civic at $24,950 is unbeatable. For tech enthusiasts, the Tesla Model 3 is the future. And if driving excitement is your priority, the Mustang GT's 480hp V8 is pure joy. Tell me more about your priorities and I'll narrow it down!",
  safety:
    "Safety is paramount! Five of our six vehicles have earned the top 5-star safety rating: Honda Civic, Toyota Camry, Tesla Model 3, Toyota Corolla Cross, and BMW 3 Series. The Ford Mustang GT has a solid 4-star rating. All vehicles come equipped with advanced driver-assistance systems including adaptive cruise control, lane-keeping assist, and automatic emergency braking.",
  electric:
    "The Tesla Model 3 is our electric offering — and what an offering it is! With 358 miles of EPA range, 346 horsepower from dual motors, and 0-60 in just 4.0 seconds, it's one of the most capable EVs on the market. Access to Tesla's Supercharger network means you can road trip with confidence. Plus, over-the-air updates keep improving the car over time. Want to explore its features in detail?",
};

function getDemoResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("afford") || lower.includes("budget"))
    return DEMO_RESPONSES.price;
  if (lower.includes("compare") || lower.includes("vs") || lower.includes("versus") || lower.includes("difference"))
    return DEMO_RESPONSES.compare;
  if (lower.includes("recommend") || lower.includes("suggest") || lower.includes("best") || lower.includes("should i"))
    return DEMO_RESPONSES.recommend;
  if (lower.includes("safe") || lower.includes("crash") || lower.includes("rating"))
    return DEMO_RESPONSES.safety;
  if (lower.includes("electric") || lower.includes("ev") || lower.includes("tesla") || lower.includes("battery"))
    return DEMO_RESPONSES.electric;

  for (const car of CARS) {
    if (lower.includes(car.brand.toLowerCase()) || lower.includes(car.name.toLowerCase())) {
      return `The ${car.year} ${car.brand} ${car.name} is a fantastic choice! Here's what makes it special:\n\n**${car.category}** — ${car.description}\n\n**Key Specs:**\n- Engine: ${car.engine} (${car.horsepower}hp)\n- ${car.mpg}\n- ${car.acceleration}\n- Price: ${car.price}\n\n**Highlights:** ${car.highlights.join(" | ")}\n\nWould you like to know more about its features, compare it with another model, or see financing options?`;
    }
  }
  return DEMO_RESPONSES.default;
}

export async function POST(request: NextRequest) {
  try {
    const { messages, carId } = (await request.json()) as {
      messages: ChatMessage[];
      carId?: string;
    };

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    if (!ANTHROPIC_API_KEY) {
      const lastMsg = messages[messages.length - 1]?.content || "";
      const reply = getDemoResponse(lastMsg);
      return NextResponse.json({ reply });
    }

    const allCarsContext = CARS.map((c) => getCarContext(c)).join("\n\n---\n\n");
    const focusedCar = carId ? CARS.find((c) => c.id === carId) : null;

    const systemPrompt = `You are a knowledgeable, friendly AI showroom assistant for a virtual car dealership. You have detailed knowledge of all vehicles in our showroom.

AVAILABLE VEHICLES:
${allCarsContext}

${focusedCar ? `\nThe customer is currently viewing: ${focusedCar.year} ${focusedCar.brand} ${focusedCar.name}. Prioritize information about this car but help with any vehicle they ask about.\n` : ""}

GUIDELINES:
- Be enthusiastic but honest — never oversell or make false claims
- Provide specific numbers and facts from the vehicle data
- When comparing cars, create clear comparisons with pros/cons
- Suggest alternatives when appropriate
- Use markdown formatting for readability (bold, bullet points)
- Keep responses concise but informative (2-4 paragraphs max)
- If asked about financing, provide general guidance (note you're not a financial advisor)
- If asked about something outside the vehicle data, be transparent about it`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: systemPrompt,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      const lastMsg = messages[messages.length - 1]?.content || "";
      return NextResponse.json({ reply: getDemoResponse(lastMsg) });
    }

    const aiResponse = await response.json();
    const reply = aiResponse.content?.[0]?.text || getDemoResponse(messages[messages.length - 1]?.content || "");

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: DEMO_RESPONSES.default });
  }
}
