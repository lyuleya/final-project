const HTML_CONTENT_TYPE = "text/html";

function isHtmlResponse(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  return contentType.includes(HTML_CONTENT_TYPE);
}

export async function isAvailableAssetUrl(url: string, signal?: AbortSignal) {
  if (!url) {
    return false;
  }

  try {
    const response = await fetch(url, {
      method: "HEAD",
      signal,
    });

    return response.ok && !isHtmlResponse(response);
  } catch {
    return false;
  }
}
