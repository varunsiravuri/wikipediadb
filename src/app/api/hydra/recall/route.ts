import { NextResponse } from "next/server";

const HYDRA_BASE_URL = "https://api.hydradb.com";

export async function POST(request: Request) {
  const apiKey = process.env.HYDRA_DB_API_KEY;
  const tenantId = process.env.HYDRADB_TENANT_ID || "wardrobe_wiki";
  const subTenantId = process.env.HYDRADB_SUB_TENANT_ID || "demo_user";
  const { query } = (await request.json()) as { query?: string };

  if (!query?.trim()) {
    return NextResponse.json(
      { message: "Ask a wardrobe question first." },
      { status: 400 },
    );
  }

  if (!apiKey) {
    return NextResponse.json({
      mode: "local",
      message: "Using local wardrobe memory.",
      memories: [],
    });
  }

  try {
    const response = await fetch(`${HYDRA_BASE_URL}/recall/recall_preferences`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tenant_id: tenantId,
        sub_tenant_id: subTenantId,
        query,
        max_results: 8,
        mode: "thinking",
        graph_context: true,
        search_forceful_relations: true,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          mode: "hydra",
          message: "Cloud recall failed. Falling back to local suggestions.",
          detail: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json({
      mode: "hydra",
      message: "Wardrobe context recalled.",
      detail: data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        mode: "hydra",
        message: "Could not reach cloud recall. Falling back to local suggestions.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
