// Vietnamese (vi) fallback dictionary for vendor/omni-viewer/omni-client.js (Law 2 modular split)
(function (root, factory) {
  const data = factory();
  if (root) root.__agPrismOmniVi = data;
  if (typeof window !== 'undefined' && window && window !== root) window.__agPrismOmniVi = data;
  if (typeof module === 'object' && module.exports) module.exports = data;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';
  return Object.freeze({
    omniOpenBuiltin: 'Mở ở khung bên',
    omniOpenPreview: 'Xem trước ở Workbench',
    omniOpenExternal: 'Mở bằng app mặc định',
    omniOpenBrowser: 'Mở bằng trình duyệt',
    omniRevealFolder: 'Hiện trong thư mục',
    omniInsertMention: 'Chèn dưới dạng @Mention',
    omniCopyLink: 'Sao chép URL liên kết',
    omniCopyAbsPath: 'Sao chép đường dẫn tuyệt đối',
    omniCopyRelPath: 'Sao chép đường dẫn tương đối',
    omniCopyText: 'Sao chép văn bản',
    omniZoomDiagram: 'Phóng to sơ đồ',
    omniViewWorkbench: 'Chế độ Workbench',
    omniViewRaw: 'Chế độ Raw',
    omniViewPreview: 'Xem trước',
    omniViewSource: 'Mã nguồn',
    omniSandboxIsolated: 'Cách ly sandbox',
    omniCopied: 'Đã sao chép',
    omniMermaidDiagram: 'Sơ đồ Mermaid',
    omniMermaidSvg: 'Mermaid SVG',
    omniHintClick: 'Nhấn',
    omniHintCtrlClick: 'Ctrl+Nhấn',
    omniLargeAutoPreviewSkipped: 'Tệp lớn (>128KB), bỏ qua tự động xem trước',
  });
});
