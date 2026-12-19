
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API health check
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "online",
        platform: "SUCCULENT",
        service: "AI Studio"
      });
    }

    // Image generation endpoint
    if (url.pathname === "/api/generate" && request.method === "POST") {
      try {
        const body = await request.json();
        const prompt = body.prompt;

        if (!prompt || typeof prompt !== "string" || prompt.length > 1000) {
          return Response.json(
            { error: "Enter a prompt of up to 1000 characters." },
            { status: 400 }
          );
        }

        const result = await env.AI.run(
          "@cf/black-forest-labs/flux-1-schnell",
          {
            prompt: prompt,
            steps: 4
          }
        );

        return new Response(result, {
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "no-store"
          }
        });

      } catch (error) {
        return Response.json(
          { error: "Image generation failed. Please try again." },
          { status: 500 }
        );
      }
    }

    if (url.pathname.startsWith("/api/")) {
  return new Response("API route not found.", { status: 404 });
}

return env.ASSETS.fetch(request);
  }
};
