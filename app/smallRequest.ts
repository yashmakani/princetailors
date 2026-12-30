// The public forms contain text only. Enforce the limit even without Content-Length.
export async function smallRequest(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site") return null;
  const reader = req.body?.getReader();
  if (!reader || Number(req.headers.get("content-length")) > 8192) return null;
  const bytes = new Uint8Array(8192);
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return new TextDecoder().decode(bytes.subarray(0, size));
    if (value.length > bytes.length - size) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, size);
    size += value.length;
  }
}
