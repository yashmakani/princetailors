import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const probe = promisify(execFile);
export async function videoDimensions(bytes, mime) {
  const dir = await mkdtemp(join(tmpdir(), "prince-upload-"));
  try {
    const path = join(dir, "upload");
    await writeFile(path, bytes, { mode: 0o600 });
    const { stdout } = await probe(
      "ffprobe",
      [
        "-v",
        "error",
        "-protocol_whitelist",
        "file",
        "-f",
        mime === "video/mp4" ? "mov" : "matroska",
        "-select_streams",
        "V:0",
        "-show_entries",
        "format=format_name:stream=width,height,codec_name",
        "-of",
        "json",
        path,
      ],
      { timeout: 6000, maxBuffer: 65536 },
    );
    const { format, streams } = JSON.parse(stdout);
    const mp4 = mime === "video/mp4";
    const track = streams?.[0];
    if (
      !format?.format_name.split(",").includes(mp4 ? "mp4" : "webm") ||
      !track ||
      !(mp4 ? ["h264", "hevc", "av1"] : ["vp8", "vp9", "av1"]).includes(
        track.codec_name,
      )
    )
      throw Error("Unsupported video");
    const { width, height } = track;
    if (!(width > 0 && height > 0 && width * height <= 40000000))
      throw Error("Invalid video dimensions");
    return { width, height };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
