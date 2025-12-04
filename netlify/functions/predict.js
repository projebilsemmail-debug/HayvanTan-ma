import fetch from "node-fetch";

export async function handler(event, context) {
  const body = JSON.parse(event.body);
  const base64Image = body.image; // base64 veri

  const hfResponse = await fetch(
    "https://api-inference.huggingface.co/models/google/vit-base-patch16-224",
    {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + process.env.HF_TOKEN,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: base64Image })
    }
  );

  const result = await hfResponse.json();

  return {
    statusCode: 200,
    body: JSON.stringify(result)
  };
}