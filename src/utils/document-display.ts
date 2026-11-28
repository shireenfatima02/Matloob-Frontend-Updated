import type { DocumentType } from "../types/worker";
import { formatFileSize } from "./file-validation";

export function documentFileHint(type?: DocumentType) {
  if (!type) return "";
  const formats = type.allowed_mime_types.map((mime) =>
    mime ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ? "DOCX"
      : mime.split("/")[1].toUpperCase(),
  );
  return `${formats.join(", ")} · ${formatFileSize(type.max_size_bytes)}`;
}

export function downloadFilename(
  disposition: string | undefined,
  fallback: string,
) {
  let filename = fallback;
  const encoded = disposition?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  const plain = disposition?.match(/filename="([^"]+)"/i)?.[1];
  if (encoded) {
    try {
      filename = decodeURIComponent(encoded.trim());
    } catch {
      /* Use trusted metadata if the header is malformed. */
    }
  } else if (plain) filename = plain;
  return (
    filename
      .replace(/[\\/\p{Cc}\p{Cf}]/gu, "_")
      .replace(/^\.+/, "_")
      .trim() || "document"
  );
}
