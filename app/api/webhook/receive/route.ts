import { jsonResponse, optionsResponse } from "@/lib/api-response";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return jsonResponse(
        { success: false, message: "Geçersiz JSON formatı." },
        400,
      );
    }

    throw error;
  }

  const data =
    body !== null && typeof body === "object"
      ? (body as Record<string, unknown>)
      : {};
  const fields = {
    name: data.name,
    email: data.email,
    message: data.message,
  };
  const missingFields = Object.entries(fields)
    .filter(([, value]) => typeof value !== "string" || value.trim() === "")
    .map(([field]) => field);

  if (missingFields.length > 0) {
    return jsonResponse(
      {
        success: false,
        message: "Gerekli alanlar eksik veya geçersiz.",
        missingFields,
      },
      400,
    );
  }

  console.log("Webhook verisi alındı:", fields);

  return jsonResponse({
    success: true,
    message: "Webhook verisi başarıyla alındı.",
    data: fields,
  });
}

export function OPTIONS(request: Request) {
  return optionsResponse(request);
}
