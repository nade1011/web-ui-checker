export async function POST(request: Request) {
    const body = await request.json();
    const url = body.url;
    const backendUrl =  process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

    const response = await fetch(`${backendUrl}/check`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url }),
    });

    const data = await response.json();
    return Response.json(data);
}