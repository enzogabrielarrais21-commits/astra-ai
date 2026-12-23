const ALLOWED_ORIGIN = "https://enzogabrielarrais21-commits.github.io";

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";

    const headers = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Rota não encontrada" }),
        { status: 404, headers }
      );
    }

    return new Response(
      JSON.stringify({
        reply: "ASTRA conectado! O servidor está funcionando. A inteligência artificial ainda precisa ser configurada."
      }),
      { status: 200, headers }
    );
  }
};
