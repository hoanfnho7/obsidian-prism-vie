// Vietnamese (vi) fallback dictionary for vendor/inline-diff/inline-diff-client.js (Law 2 modular split)
(function (root, factory) {
  const data = factory();
  if (root) root.__agPrismInlineDiffVi = data;
  if (typeof window !== 'undefined' && window && window !== root) window.__agPrismInlineDiffVi = data;
  if (typeof module === 'object' && module.exports) module.exports = data;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';
  return Object.freeze({
    inlineDiffOpenSidebar: 'Mở diff đầy đủ ở thanh bên',
    inlineDiffCollapse: 'Thu gọn',
    inlineDiffLoading: 'Đang tải diff...',
    inlineDiffBinary: 'Không thể xem trước tệp nhị phân trực tiếp. Chuột phải để mở ở thanh bên.',
    inlineDiffNoPreview: 'Không có diff trực tiếp cho bước này. Chuột phải để mở ở thanh bên.',
    inlineDiffSensitive: 'Được bảo vệ bởi quy tắc riêng tư; bỏ qua xem trước tại chỗ (chuột phải để xem ở thanh bên).',
    inlineDiffSnapshotNotice: 'Chưa theo dõi bởi Git · đang xem tệp hiện tại (chuột phải để mở diff đầy đủ ở thanh bên)',
    inlineDiffLongLinesTag: 'dòng dài',
    inlineDiffStepBadge: 'Bước này',
    inlineDiffMenuExpand: 'Mở rộng diff tại chỗ',
    inlineDiffMenuCollapse: 'Thu gọn diff tại chỗ',
    inlineDiffMenuCopyPath: 'Sao chép đường dẫn tệp',
    inlineDiffLargeExpandBtn: '⋯ Đang hiện các đoạn chính · Nhấn để mở toàn bộ diff ở thanh bên',
    inlineDiffExpandAll: 'Mở rộng toàn bộ (còn {n} dòng)',
    inlineDiffExpandAllPlain: 'Mở rộng toàn bộ',
    inlineDiffCumulativeNotice: 'Diff tích lũy của cây thư mục (+{a} -{d}) · nhấn góc phải trên để xem chính xác ở thanh bên',
  });
});
