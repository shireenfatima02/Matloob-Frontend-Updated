import { it, expect } from "vitest";
import { downloadFilename } from "./document-display";
it("uses encoded attachment names and safe metadata fallback", () => {
  expect(
    downloadFilename(
      "attachment; filename*=UTF-8''report%20one.pdf",
      "file.pdf",
    ),
  ).toBe("report one.pdf");
  expect(downloadFilename(undefined, "saved.png")).toBe("saved.png");
  expect(
    downloadFilename("attachment; filename*=UTF-8''%ZZ", "saved.png"),
  ).toBe("saved.png");
});
it("removes paths, control characters and bidi filename overrides", () => {
  expect(
    downloadFilename(
      "attachment; filename*=UTF-8''..%2F..%5Cx%00%E2%80%AE.pdf",
      "file.pdf",
    ),
  ).toBe("__.._x__.pdf");
});
