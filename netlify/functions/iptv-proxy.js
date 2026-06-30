export default async (req) => {
  try {
    const url = req.queryStringParameters?.url
    if (!url) {
      return { statusCode: 400, body: "Missing url" }
    }

    const targetUrl = decodeURIComponent(url)
    const isM3U8 = /\.m3u8(\?|$)/i.test(targetUrl)

    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "*/*",
      },
    })

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: `Origin server returned ${response.status}`,
      }
    }

    if (isM3U8) {
      const text = await response.text()
      return {
        statusCode: 200,
        headers: {
          "Content-Type": "application/vnd.apple.mpegurl",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store",
        },
        body: text,
      }
    }

    const arrayBuffer = await response.arrayBuffer()
    return {
      statusCode: 200,
      headers: {
        "Content-Type": response.headers.get("content-type") || "video/MP2T",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
      body: Buffer.from(arrayBuffer).toString("base64"),
      isBase64Encoded: true,
    }
  } catch (error) {
    return {
      statusCode: 502,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: `IPTV proxy error: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}