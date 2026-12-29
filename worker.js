

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      if (!env.SHOTSTACK_API_KEY) {
        return Response.json(
          { error: "Clé API non configurée" },
          { status: 500 }
        );
      }

      const path = url.pathname.replace("/api", "");
      const response = await fetch(
        "https://api.shotstack.io/edit/stage" + path,
        {
          method: request.method,
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "x-api-key": env.SHOTSTACK_API_KEY
          },
          body: ["GET", "HEAD"].includes(request.method)
            ? undefined
            : await request.text()
        }
      );

      return new Response(await response.text(), {
        status: response.status,
        headers: { "Content-Type": "application/json" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
