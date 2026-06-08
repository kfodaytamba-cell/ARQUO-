import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { 
      propertyType = 'House',
      style = 'Modern',
      bedrooms = 3,
      bathrooms = 2,
      budget = 'Medium',
      floors = 1,
      features = []
    } = await req.json();

    const prompt = `Act as an expert architect and construction estimator. 
    Analyze the following request for a ${propertyType} with a ${style} style. 
    Specs: ${bedrooms} Bedrooms, ${bathrooms} Bathrooms, ${floors} Floor(s).
    Budget range context: ${budget}.
    Additional features: ${features.join(", ")}.
    
    Please provide an intelligent design breakdown, a realistic cost estimate distribution, and a core materials list.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy, professional title for this project design" },
            estimatedTotalCost: { type: Type.STRING, description: "A formatted string representing the total custom estimate, e.g. '$350,000 - $420,000'" },
            costBreakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  amount: { type: Type.STRING },
                  percentage: { type: Type.NUMBER, description: "Estimated percentage of total budget (0-100)" }
                }
              }
            },
            materialsList: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING },
                  description: { type: Type.STRING },
                  priority: { type: Type.STRING, description: "High, Medium, or Low" }
                }
              }
            },
            structuralDetails: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key architectural constraints or details like foundation type, roofing, insulation."
            },
            landscapeLighting: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Recommendations for landscaping and lighting based on the style."
            }
          },
          required: ["title", "estimatedTotalCost", "costBreakdown", "materialsList", "structuralDetails", "landscapeLighting"]
        }
      }
    });

    const data = JSON.parse(response.text?.trim() || "{}");
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error generating design:", error);
    return NextResponse.json({ error: "Failed to generate design breakdown." }, { status: 500 });
  }
}
