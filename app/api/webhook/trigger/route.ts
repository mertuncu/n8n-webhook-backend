import { jsonResponse, optionsResponse } from "@/lib/api-response";

export async function GET() {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    return jsonResponse(
      {
        success: false,
        message: "N8N_WEBHOOK_URL ortam değişkeni tanımlanmamış.",
      },
      500,
    );
  }

  const payload = {
    event: "new_order",
    orderId: "ORD-1001",
    customer: "Ahmet Yılmaz",
    amount: 1500,
  };

  try {
    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const responseText = await n8nResponse.text();
    let responseData: unknown = null;

    if (responseText) {
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = responseText;
      }
    }

    if (!n8nResponse.ok) {
      return jsonResponse(
        {
          success: false,
          message: "n8n workflow isteği başarısız oldu.",
          n8nResponse: responseData,
        },
        502,
      );
    }

    return jsonResponse({
      success: true,
      message: "n8n workflow başarıyla tetiklendi.",
      n8nResponse: responseData,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("n8n webhook bağlantı hatası:", message);

    return jsonResponse(
      {
        success: false,
        message: "n8n webhook'una bağlanılamadı.",
      },
      502,
    );
  }
}

export function OPTIONS(request: Request) {
  return optionsResponse(request);
}
