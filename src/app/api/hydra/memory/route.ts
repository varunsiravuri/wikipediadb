import { NextResponse } from "next/server";

const HYDRA_BASE_URL = "https://api.hydradb.com";

type WardrobeMemory = {
  id: string;
  name: string;
  category: string;
  color: string;
  location: string;
  occasion: string;
  weather: string;
  notes: string;
  wornCount: number;
};

export async function POST(request: Request) {
  const apiKey = process.env.HYDRA_DB_API_KEY;
  const tenantId = process.env.HYDRADB_TENANT_ID || "wardrobe_wiki";
  const subTenantId = process.env.HYDRADB_SUB_TENANT_ID || "demo_user";

  if (!apiKey) {
    return NextResponse.json({
      mode: "local",
      message: "Saved in local wardrobe memory.",
    });
  }

  try {
    const item = (await request.json()) as WardrobeMemory;
    const memoryText = [
      `${item.name} is a ${item.color} ${item.category}.`,
      `Occasion: ${item.occasion || "unspecified"}.`,
      `Weather fit: ${item.weather || "any weather"}.`,
      `Stored at: ${item.location || "unknown place"}.`,
      item.notes ? `Notes: ${item.notes}.` : "",
      `Worn count: ${item.wornCount}.`,
    ]
      .filter(Boolean)
      .join(" ");

    const response = await fetch(`${HYDRA_BASE_URL}/memories/add_memory`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tenant_id: tenantId,
        sub_tenant_id: subTenantId,
        upsert: true,
        memories: [
          {
            text: memoryText,
            source_id: item.id,
            infer: true,
            user_name: "WardrobeWiki user",
            custom_instructions:
              "Extract clothing preferences, outfit compatibility, storage location, weather fit, and occasion patterns.",
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          mode: "hydra",
          message: "Cloud memory rejected the item.",
          detail: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json({
      mode: "hydra",
      message: "Wardrobe memory saved.",
      detail: data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        mode: "hydra",
        message: "Could not save to cloud memory. Your local data is still safe.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
