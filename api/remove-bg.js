module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.REMOVE_BG_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Server missing REMOVE_BG_API_KEY" });
  }

  const imageFileB64 = req.body && req.body.imageFileB64;
  if (!imageFileB64 || typeof imageFileB64 !== "string") {
    return res.status(400).json({ error: "Missing imageFileB64" });
  }

  try {
    const removeBgResponse = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey
      },
      body: (() => {
        const formData = new FormData();
        formData.append("image_file_b64", imageFileB64);
        formData.append("size", "auto");
        return formData;
      })()
    });

    if (!removeBgResponse.ok) {
      const errorText = await removeBgResponse.text();
      return res.status(removeBgResponse.status).json({ error: errorText || "remove.bg request failed" });
    }

    const contentType = removeBgResponse.headers.get("content-type") || "image/png";
    const buffer = Buffer.from(await removeBgResponse.arrayBuffer());

    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(buffer);
  } catch (error) {
    return res.status(500).json({ error: error && error.message ? error.message : "Unexpected server error" });
  }
};
