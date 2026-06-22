export async function POST(req) {
  try {
    const { message } = await req.json();

    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mistral", 

        prompt: message,
        stream: false,
      }),
    });

    const data = await res.json();

    return Response.json({
      reply: data.response || "No response from model",
    });
  } catch (error) {
    console.error(error);

    return Response.json({
      reply: "Ollama error",
    });
  }
}