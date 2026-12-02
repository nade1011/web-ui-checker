export async function POST(request: Request) {
    const body = await request.json();
    const url = body.url;

    const response = await fetch("http://127.0.0.1:8000/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url }),
    });

    const data = await response.json();
    return Response.json(data);
}