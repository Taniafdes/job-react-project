export default async function handler(req, res) {
  try {
    const { id } = req.query;

    const response = await fetch(`${process.env.BASE_API_URL}/api/v1/jobs/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("error-response", error);
    return res.status(500).json({ error: error.message });
  }
}
