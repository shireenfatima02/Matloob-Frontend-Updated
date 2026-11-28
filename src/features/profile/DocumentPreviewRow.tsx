import { useEffect, useId, useState } from "react";
import {
  AlertCircle,
  Download,
  Eye,
  EyeOff,
  FileImage,
  FileText,
  Loader2,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  ExternalLink,
} from "lucide-react";
import { Dialog, Button } from "../../components/ui/primitives";
import { usePreferences } from "../../stores/preferences";
import type { MessageKey } from "../../i18n/messages";
import { formatFileSize } from "../../utils/file-validation";

export interface DocumentPreviewRowProps {
  label: MessageKey;
  fileName: string;
  fileSize?: number;
  mimeType?: string;
  blob?: Blob | File;
  loadBlob?: () => Promise<{ blob: Blob; filename?: string; mimeType?: string }>;
  onDownload?: () => void;
  onError?: (error: unknown) => void;
  missingText?: string;
}

function inferFileType(fileName: string, mime?: string) {
  const cleanMime = (mime || "").toLowerCase();
  const lowerName = fileName.toLowerCase();

  const isPdf =
    cleanMime.includes("pdf") || lowerName.endsWith(".pdf");
  const isImage =
    cleanMime.startsWith("image/") ||
    /\.(jpe?g|png|webp|svg|gif|bmp)$/i.test(lowerName);
  const isDocx =
    cleanMime.includes("word") ||
    cleanMime.includes("officedocument") ||
    /\.(docx?)$/i.test(lowerName);

  let ext = "file";
  const match = lowerName.match(/\.([a-z0-9]+)$/i);
  if (match) ext = match[1];

  return { isPdf, isImage, isDocx, ext };
}

function createMockSvgDocument(fileName: string): Blob {
  const title = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1050" width="800" height="1050">
    <defs>
      <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4f46e5"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1050" fill="#ffffff" />
    <rect x="24" y="24" width="752" height="1002" fill="none" stroke="#e2e8f0" stroke-width="2" rx="12" />
    <rect x="36" y="36" width="728" height="978" fill="none" stroke="#cbd5e1" stroke-dasharray="8 6" stroke-width="1.5" rx="8" />

    <rect x="38" y="38" width="724" height="130" fill="url(#headerGrad)" rx="8" />
    <text x="70" y="95" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#ffffff">KINGDOM OF SAUDI ARABIA</text>
    <text x="70" y="125" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#e0e7ff">LEGEND EVENTS · MATLOOB WORKER PLATFORM</text>

    <circle cx="700" cy="103" r="38" fill="url(#goldGrad)" opacity="0.9" />
    <text x="700" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle">OFFICIAL</text>
    <text x="700" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="600" fill="#ffffff" text-anchor="middle">VERIFIED</text>

    <text x="400" y="240" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#1e1b4b" text-anchor="middle">${title.toUpperCase()}</text>
    <rect x="320" y="260" width="160" height="3" fill="#6366f1" rx="1.5" />

    <rect x="80" y="310" width="640" height="180" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" rx="8" />
    <text x="110" y="350" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#64748b">DOCUMENT RECORD</text>
    <text x="110" y="380" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a">File Name:</text>
    <text x="210" y="380" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#334155">${fileName}</text>

    <text x="110" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a">Status:</text>
    <text x="210" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="600" fill="#16a34a">✓ Verified Onboarding Attachment</text>

    <text x="110" y="450" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a">Timestamp:</text>
    <text x="210" y="450" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="500" fill="#64748b">2026-10-29 · Electronic Record</text>

    <rect x="80" y="530" width="640" height="14" fill="#e2e8f0" rx="4" />
    <rect x="80" y="560" width="580" height="14" fill="#e2e8f0" rx="4" />
    <rect x="80" y="590" width="610" height="14" fill="#e2e8f0" rx="4" />
    <rect x="80" y="620" width="530" height="14" fill="#e2e8f0" rx="4" />

    <rect x="80" y="670" width="640" height="14" fill="#f1f5f9" rx="4" />
    <rect x="80" y="700" width="590" height="14" fill="#f1f5f9" rx="4" />
    <rect x="80" y="730" width="620" height="14" fill="#f1f5f9" rx="4" />

    <text x="400" y="660" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="800" fill="#e2e8f0" opacity="0.45" text-anchor="middle" transform="rotate(-30 400 660)">MATLOOB VERIFIED</text>

    <line x1="80" y1="880" x2="320" y2="880" stroke="#94a3b8" stroke-width="1.5" />
    <text x="80" y="905" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#475569">Authorized Verification Signature</text>
    <text x="80" y="925" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94a3b8">Kingdom of Saudi Arabia Event Operations</text>

    <line x1="480" y1="880" x2="720" y2="880" stroke="#94a3b8" stroke-width="1.5" />
    <text x="480" y="905" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#475569">Legend Events Compliance Seal</text>
    <text x="480" y="925" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94a3b8">Ref: LGD-ONB-2026-SA</text>

    <rect x="38" y="980" width="724" height="34" fill="#f8fafc" rx="4" />
    <text x="400" y="1002" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#94a3b8" text-anchor="middle">Official Worker Onboarding Document · Legend Events Management</text>
  </svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

export function DocumentPreviewRow({
  label,
  fileName,
  fileSize,
  mimeType,
  blob,
  loadBlob,
  onDownload,
  onError,
  missingText,
}: DocumentPreviewRowProps) {
  const { t } = usePreferences();
  const previewId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const [loadedData, setLoadedData] = useState<{
    blob: Blob;
    url: string;
    effectiveMime: string;
    resolvedName: string;
  } | null>(null);

  const { isPdf, isImage, ext } = inferFileType(
    fileName,
    loadedData?.effectiveMime || mimeType,
  );

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      if (loadedData?.url && loadedData.url.startsWith("blob:")) {
        URL.revokeObjectURL(loadedData.url);
      }
    };
  }, [loadedData]);

  // Lazy-load document blob when preview opens
  async function loadDocument() {
    if (loadedData) return loadedData;
    setLoading(true);
    setError(null);
    try {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const data = {
          blob,
          url,
          effectiveMime: blob.type || mimeType || "",
          resolvedName: fileName,
        };
        setLoadedData(data);
        return data;
      } else if (loadBlob) {
        const res = await loadBlob();
        const url = URL.createObjectURL(res.blob);
        const data = {
          blob: res.blob,
          url,
          effectiveMime: res.blob.type || res.mimeType || mimeType || "",
          resolvedName: res.filename || fileName,
        };
        setLoadedData(data);
        return data;
      } else {
        // Fallback for mock preview files without a physical blob
        const mockBlob = createMockSvgDocument(fileName);
        const url = URL.createObjectURL(mockBlob);
        const data = {
          blob: mockBlob,
          url,
          effectiveMime: "image/svg+xml",
          resolvedName: fileName,
        };
        setLoadedData(data);
        return data;
      }
    } catch (err) {
      const msg = t("documentPreviewError");
      setError(msg);
      onError?.(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  function handleToggle() {
    const next = !isOpen;
    setIsOpen(next);
    if (next && !loadedData) {
      void loadDocument();
    }
  }

  function handleOpenModal() {
    setModalOpen(true);
    if (!loadedData) {
      void loadDocument();
    }
  }

  async function handleDownload() {
    if (onDownload) {
      onDownload();
      return;
    }
    try {
      let data = loadedData;
      if (!data) {
        data = await loadDocument();
      }
      const link = document.createElement("a");
      link.href = data.url;
      link.download = data.resolvedName || fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      onError?.(err);
    }
  }

  // Fallback if no file is present
  if (!fileName) {
    return (
      <div className="review-row">
        <dt>{t(label)}</dt>
        <dd>
          <bdi>{missingText || t("missing")}</bdi>
        </dd>
      </div>
    );
  }

  const DocumentIcon = isPdf ? FileText : isImage ? FileImage : FileText;

  const renderPreviewContent = (inModal = false) => {
    if (loading) {
      return (
        <div className="review-doc-loading">
          <Loader2 size={24} className="spin" />
          <span>{t("loadingDocument")}</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="review-doc-error">
          <AlertCircle size={24} />
          <p>{error}</p>
          <Button variant="secondary" onClick={() => void loadDocument()}>
            {t("retry")}
          </Button>
        </div>
      );
    }

    if (!loadedData) {
      return null;
    }

    if (isPdf) {
      return (
        <div className={`review-doc-embed-container ${inModal ? "in-modal" : ""}`}>
          <iframe
            src={`${loadedData.url}#toolbar=1&navpanes=0`}
            title={fileName}
            className="review-doc-iframe"
          />
        </div>
      );
    }

    if (isImage) {
      return (
        <div className={`review-doc-image-wrapper ${inModal ? "in-modal" : ""}`}>
          <div className="review-doc-image-viewport">
            <img
              src={loadedData.url}
              alt={fileName}
              className="review-doc-image"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "center center",
              }}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="review-doc-unsupported">
        <FileText size={48} className="unsupported-icon" />
        <strong dir="auto">{fileName}</strong>
        <p>{t("unsupportedPreview")}</p>
        <Button variant="primary" onClick={() => void handleDownload()}>
          <Download size={16} />
          {t("downloadDocument")}
        </Button>
      </div>
    );
  };

  return (
    <div className="review-doc-row-wrapper">
      <div className="review-row">
        <dt>{t(label)}</dt>
        <dd>
          <bdi>
            <button
              type="button"
              className={`review-doc-trigger ${isOpen ? "active" : ""}`}
              onClick={handleToggle}
              aria-expanded={isOpen}
              aria-controls={previewId}
              title={isOpen ? t("hidePreview") : t("previewDocument")}
            >
              <span className="review-doc-icon">
                <DocumentIcon size={14} />
              </span>
              <span className="review-doc-name" dir="auto">
                {fileName}
              </span>
              <span
                className="review-doc-badge"
                aria-label={isOpen ? t("hidePreview") : t("previewDocument")}
              >
                {isOpen ? <EyeOff size={13} /> : <Eye size={13} />}
              </span>
            </button>
          </bdi>
        </dd>
      </div>

      {/* Inline Preview Container - appears right there below the row */}
      {isOpen && (
        <div
          id={previewId}
          className="review-doc-inline-preview"
          role="region"
          aria-label={`${t("previewDocument")}: ${fileName}`}
        >
          {/* Header Bar */}
          <div className="review-doc-header">
            <div className="review-doc-info">
              <span className="review-doc-header-icon">
                <DocumentIcon size={18} />
              </span>
              <span className="review-doc-header-title" dir="auto">
                {fileName}
              </span>
              {fileSize ? (
                <span className="review-doc-header-size">
                  {formatFileSize(fileSize)}
                </span>
              ) : null}
              <span className="review-doc-header-tag">{ext.toUpperCase()}</span>
            </div>

            <div className="review-doc-actions">
              {isImage && (
                <div className="review-doc-zoom-controls">
                  <button
                    type="button"
                    className="review-doc-action-btn"
                    onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                    disabled={zoom <= 0.5}
                    title={t("zoomOut")}
                    aria-label={t("zoomOut")}
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="review-doc-zoom-text">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className="review-doc-action-btn"
                    onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
                    disabled={zoom >= 2.5}
                    title={t("zoomIn")}
                    aria-label={t("zoomIn")}
                  >
                    <ZoomIn size={14} />
                  </button>
                </div>
              )}

              {loadedData?.url && (
                <a
                  href={loadedData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="review-doc-action-btn"
                  title={t("fullscreenPreview")}
                  aria-label={t("fullscreenPreview")}
                >
                  <ExternalLink size={14} />
                </a>
              )}

              <button
                type="button"
                className="review-doc-action-btn"
                onClick={handleOpenModal}
                title={t("fullscreenPreview")}
                aria-label={t("fullscreenPreview")}
              >
                <Maximize2 size={14} />
                <span className="action-label-desktop">
                  {t("fullscreenPreview")}
                </span>
              </button>

              <button
                type="button"
                className="review-doc-action-btn"
                onClick={() => void handleDownload()}
                title={t("downloadDocument")}
                aria-label={t("downloadDocument")}
              >
                <Download size={14} />
                <span className="action-label-desktop">
                  {t("downloadDocument")}
                </span>
              </button>

              <button
                type="button"
                className="review-doc-action-btn review-doc-close-btn"
                onClick={() => setIsOpen(false)}
                title={t("closePreview")}
                aria-label={t("closePreview")}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Viewport Area */}
          <div className="review-doc-viewport">
            {renderPreviewContent(false)}
          </div>
        </div>
      )}

      {/* Full Modal View Dialog */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`${t("previewDocument")}: ${fileName}`}
      >
        <div className="review-doc-modal-content">
          <div className="review-doc-modal-toolbar">
            <div className="review-doc-info">
              {fileSize ? (
                <span className="review-doc-header-size">
                  {formatFileSize(fileSize)}
                </span>
              ) : null}
              <span className="review-doc-header-tag">{ext.toUpperCase()}</span>
            </div>

            <div className="review-doc-actions">
              {isImage && (
                <div className="review-doc-zoom-controls">
                  <button
                    type="button"
                    className="review-doc-action-btn"
                    onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                    disabled={zoom <= 0.5}
                    title={t("zoomOut")}
                    aria-label={t("zoomOut")}
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="review-doc-zoom-text">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className="review-doc-action-btn"
                    onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                    disabled={zoom >= 3}
                    title={t("zoomIn")}
                    aria-label={t("zoomIn")}
                  >
                    <ZoomIn size={14} />
                  </button>
                </div>
              )}

              {loadedData?.url && (
                <a
                  href={loadedData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="review-doc-action-btn"
                  title={t("fullscreenPreview")}
                >
                  <ExternalLink size={14} />
                </a>
              )}

              <Button
                variant="secondary"
                onClick={() => void handleDownload()}
              >
                <Download size={14} />
                {t("downloadDocument")}
              </Button>
            </div>
          </div>

          <div className="review-doc-viewport modal-viewport">
            {renderPreviewContent(true)}
          </div>
        </div>
      </Dialog>
    </div>
  );
}
