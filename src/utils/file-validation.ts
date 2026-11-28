export const PREVIEW_MAX_FILE_BYTES = 10 * 1024 * 1024;
export function isPreviewFileAllowed(file: Pick<File, "size" | "name">) {
  return (
    file.size <= PREVIEW_MAX_FILE_BYTES &&
    /\.(pdf|docx|jpe?g|png)$/i.test(file.name)
  );
}
export function formatFileSize(size: number) {
  return size < 1024 * 1024
    ? `${Math.max(1, Math.round(size / 1024))} KB`
    : `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
