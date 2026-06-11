# Syncly — UI Design Specification
> Dành cho designer / Stitch để tạo pixel-perfect mockup  
> Version 1.0 · 07/06/2026

---

## 0. Tổng Quan Thiết Kế

### Triết lý
Syncly là công cụ **vận hành** — không phải marketing. Người dùng mở app lúc 6 giờ sáng, xử lý hàng trăm đơn trong 15 phút rồi đóng lại. Mọi quyết định thiết kế phải phục vụ **tốc độ**, **độ tin cậy** và **mật độ thông tin cao** — không phải thẩm mỹ thuần túy.

Tham chiếu phong cách: Linear, Retool, Grafana — enterprise tool hiện đại, không phải B2C app.

### Nền tảng
- **Desktop-first** (breakpoint chính: 1280px+)
- **Responsive** xuống mobile (breakpoint: 768px tablet, 375px mobile)
- **Light mode mặc định**, hỗ trợ dark mode với toggle

---

## 1. Design Tokens

### 1.1 Color Palette

#### Light Mode
```
--color-primary-600:     #0F4CDB   /* Brand blue — CTA, active state, link */
--color-primary-500:     #2563EB   /* Hover state */
--color-primary-100:     #DBEAFE   /* Tinted background, selected row */
--color-primary-50:      #EFF6FF   /* Subtle tint */

--color-accent-500:      #FF5C00   /* Orange — badge mới, số nổi bật */
--color-accent-100:      #FFEDD5   /* Accent background nhạt */

--color-success-500:     #16A34A   /* Đơn thành công, tồn kho OK */
--color-success-100:     #DCFCE7
--color-warning-500:     #D97706   /* Tồn kho thấp, cảnh báo */
--color-warning-100:     #FEF3C7
--color-danger-500:      #DC2626   /* Lỗi, đơn hủy, tồn kho 0 */
--color-danger-100:      #FEE2E2

--color-neutral-950:     #0A0A0B   /* Text chính trên nền tối */
--color-neutral-900:     #0D1117   /* Heading text */
--color-neutral-700:     #374151   /* Body text */
--color-neutral-500:     #6B7280   /* Label, placeholder, muted */
--color-neutral-300:     #D1D5DB   /* Border nhạt */
--color-neutral-200:     #E5E7EB   /* Divider */
--color-neutral-100:     #F3F4F6   /* Nền row zebra, input bg */
--color-neutral-50:      #F9FAFB   /* Nền trang */
--color-white:           #FFFFFF
```

#### Dark Mode (prefix: dark:)
```
--color-bg-primary:      #0D1117   /* Nền trang chính */
--color-bg-secondary:    #161B22   /* Sidebar, card */
--color-bg-elevated:     #1C2128   /* Dropdown, modal */
--color-bg-border:       #30363D   /* Border */

--color-text-primary:    #E6EDF3
--color-text-secondary:  #8B949E
--color-text-muted:      #6E7681

--color-primary-400:     #58A6FF   /* Link, active trên nền tối */
--color-primary-900:     #0C2D6B   /* Selected row bg trên nền tối */
```

### 1.2 Typography

**Font chính:** `Inter` (Google Fonts) — số liệu, data, body  
**Font tiêu đề:** `DM Sans` — heading lớn, sidebar label  
**Font mono:** `JetBrains Mono` — tracking number, order ID, SKU code

```
/* Type Scale */
--text-xs:    11px / 1.4  /* Badge, caption, timestamp nhỏ */
--text-sm:    13px / 1.5  /* Table row, label, tooltip */
--text-base:  14px / 1.6  /* Body mặc định */
--text-md:    15px / 1.6  /* Input, button */
--text-lg:    18px / 1.4  /* Section heading */
--text-xl:    22px / 1.3  /* Page title */
--text-2xl:   28px / 1.2  /* Dashboard metric lớn */
--text-3xl:   36px / 1.1  /* Hero stat */

/* Font weight */
--font-regular:  400
--font-medium:   500
--font-semibold: 600
--font-bold:     700
```

### 1.3 Spacing & Grid

```
/* Spacing scale (base 4px) */
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   20px
--space-6:   24px
--space-8:   32px
--space-10:  40px
--space-12:  48px
--space-16:  64px

/* Border radius */
--radius-sm:   4px    /* Input, button nhỏ */
--radius-md:   6px    /* Card, dropdown */
--radius-lg:   8px    /* Modal, panel */
--radius-xl:   12px   /* Badge lớn, avatar */
--radius-full: 9999px /* Pill badge, toggle */

/* Shadow */
--shadow-sm:  0 1px 2px rgba(0,0,0,0.06)
--shadow-md:  0 4px 12px rgba(0,0,0,0.08)
--shadow-lg:  0 8px 24px rgba(0,0,0,0.12)
--shadow-xl:  0 16px 48px rgba(0,0,0,0.16)
```

### 1.4 Grid Layout

```
/* Desktop (1280px+) */
Sidebar:        240px fixed
Main content:   calc(100vw - 240px)
Inner max-width: 1200px
Content padding: 24px

/* Tablet (768px–1279px) */
Sidebar:        Collapsed, icon-only 56px
Main content:   calc(100vw - 56px)

/* Mobile (<768px) */
Sidebar:        Bottom navigation bar
Main content:   100vw, padding 16px
```

---

## 2. Component Library

### 2.1 Buttons

```
/* Primary — hành động chính */
bg: --color-primary-600
text: white
padding: 8px 16px
height: 36px
radius: --radius-sm
font: 14px / semibold
hover: bg --color-primary-500
active: scale(0.98)
disabled: opacity 0.5, cursor not-allowed

/* Secondary — hành động phụ */
bg: white
border: 1px solid --color-neutral-300
text: --color-neutral-700
hover: bg --color-neutral-100

/* Danger — hủy, xóa */
bg: --color-danger-500
text: white
hover: bg #B91C1C

/* Ghost — trong table, icon action */
bg: transparent
text: --color-neutral-500
hover: bg --color-neutral-100, text --color-neutral-900

/* Icon Button — chỉ có icon, không có text */
width: 32px, height: 32px
radius: --radius-sm

/* Button sizes */
sm: height 28px, padding 6px 10px, text 13px
md: height 36px, padding 8px 16px, text 14px  (mặc định)
lg: height 40px, padding 10px 20px, text 15px
```

### 2.2 Form Controls

```
/* Text Input */
height: 36px
padding: 8px 12px
border: 1px solid --color-neutral-300
radius: --radius-sm
font: 14px
bg: white
focus: border --color-primary-600, ring 2px --color-primary-100
error: border --color-danger-500
placeholder: --color-neutral-500

/* Search Input */
Giống Text Input nhưng có icon search bên trái (16px, màu neutral-500)
padding-left: 36px
Clear button (×) hiện khi có giá trị

/* Select / Dropdown */
Giống Text Input + chevron-down icon bên phải
Dropdown panel: bg white, shadow-md, max-height 240px, scroll
Option hover: bg --color-neutral-100
Option selected: bg --color-primary-50, text --color-primary-600, check icon bên phải

/* Checkbox */
size: 16x16px
border: 1.5px solid --color-neutral-300
radius: 3px
checked: bg --color-primary-600, white checkmark
indeterminate: bg --color-primary-600, white dash

/* Toggle Switch */
track: 36x20px, radius-full
bg off: --color-neutral-300
bg on: --color-primary-600
thumb: 16x16px, white, shadow-sm
transition: 150ms ease

/* Date Range Picker */
2 input fields (từ ngày — đến ngày) kết nối với nhau
Calendar popup: 2 tháng song song trên desktop, 1 tháng trên mobile
Preset buttons: Hôm nay / 7 ngày / 30 ngày / Tháng này
```

### 2.3 Badge / Tag

```
/* Status Badge — trong bảng đơn hàng */
Kích thước: height 22px, padding 2px 8px, radius-full, text 12px semibold

PENDING:   bg #FEF3C7  text #92400E  •  "Chờ xác nhận"
CONFIRMED: bg #DBEAFE  text #1E40AF  •  "Đã xác nhận"
SHIPPING:  bg #EDE9FE  text #5B21B6  •  "Đang giao"
DELIVERED: bg #DCFCE7  text #166534  •  "Đã giao"
CANCELLED: bg #FEE2E2  text #991B1B  •  "Đã hủy"
RETURNING: bg #FFF7ED  text #9A3412  •  "Hoàn hàng"

/* Platform Badge */
Shopee:     bg #FF5722  text white   icon shopee logo 12px
TikTok:     bg #000000  text white   icon tiktok logo 12px
```

### 2.4 Table

```
/* Data Table — dùng cho danh sách đơn, sản phẩm */
Header row:
  bg: --color-neutral-50
  border-bottom: 2px solid --color-neutral-200
  text: 12px / semibold / --color-neutral-500 / uppercase / letter-spacing 0.5px
  height: 40px
  padding: 0 12px
  sortable columns: sort icon (neutral-400), hover highlight

Data row:
  height: 52px (đơn hàng có nhiều info), 44px (bảng đơn giản)
  border-bottom: 1px solid --color-neutral-100
  padding: 0 12px
  hover: bg --color-neutral-50
  selected: bg --color-primary-50, left border 3px solid --color-primary-600
  text: 14px / neutral-700

  Zebra striping: KHÔNG dùng — dùng hover state thay thế

Checkbox column: 40px, căn giữa
Action column: 80px, căn phải, hiện khi hover row (ghost buttons)

Pagination:
  Rows per page selector: 20 / 50 / 100
  Page info: "Hiển thị 1–20 của 342 đơn"
  Prev / Next buttons
  Trang hiện tại: số trực tiếp

Empty state:
  Icon minh họa (outline, 64px)
  Title: "Chưa có đơn hàng nào"
  Sub: "Kết nối sàn để bắt đầu đồng bộ đơn hàng"
  CTA button nếu cần action

Loading state:
  Skeleton rows (4–6 rows), animated shimmer
  KHÔNG dùng spinner toàn trang
```

### 2.5 Cards & Panels

```
/* Metric Card — dùng trong dashboard */
bg: white (light) / --color-bg-secondary (dark)
border: 1px solid --color-neutral-200
radius: --radius-lg
padding: 20px 24px
shadow: --shadow-sm

Cấu trúc:
  Label: 12px / semibold / neutral-500 / uppercase
  Value: 28px / bold / neutral-900 (hoặc color tương ứng)
  Delta: 13px / medium — màu xanh nếu tăng (+12%), đỏ nếu giảm (-5%)
  Icon: 20px, bg tinted, rounded 8px, góc phải trên

/* Info Panel — chi tiết đơn hàng */
bg: white
border: 1px solid --color-neutral-200
radius: --radius-lg
padding: 0

Header: padding 16px 20px, border-bottom, title 15px semibold
Body: padding 16px 20px
Section divider: border-top 1px dashed neutral-200 + padding 16px 20px

/* Alert Banner */
Cấu trúc: icon 16px + text + optional action
radius: --radius-md
padding: 12px 16px

info:    bg --color-primary-50    border-left 3px --color-primary-600
success: bg --color-success-100   border-left 3px --color-success-500
warning: bg --color-warning-100   border-left 3px --color-warning-500
danger:  bg --color-danger-100    border-left 3px --color-danger-500
```

### 2.6 Modal & Drawer

```
/* Modal — confirm action, form nhỏ */
Overlay: rgba(0,0,0,0.4) backdrop-blur(2px)
Panel: bg white, radius --radius-lg, shadow-xl
Sizes:
  sm: 400px width
  md: 560px width  (mặc định)
  lg: 720px width

Cấu trúc:
  Header: padding 20px 24px, title 17px semibold, close button (×) góc phải
  Body: padding 20px 24px
  Footer: padding 16px 24px, border-top, actions căn phải (Cancel + Primary action)

Animation: scale từ 0.95 + opacity 0 → 1, duration 150ms ease-out

/* Drawer / Side Panel — chi tiết đơn hàng */
Position: right side
Width: 480px desktop, 100% mobile
Overlay: rgba(0,0,0,0.3)
Slide in từ right, duration 200ms ease-out
Header: title + close button + optional action buttons
Body: scroll độc lập với trang chính
```

### 2.7 Toast Notifications

```
Position: top-right, 16px từ cạnh
Stack: max 3 toasts, mới nhất ở trên
Width: 360px
radius: --radius-md
shadow: --shadow-lg
padding: 14px 16px
Duration: 4 giây, có progress bar mỏng (2px) ở dưới

Variants:
  success: icon check-circle (xanh) + text
  error:   icon x-circle (đỏ) + text + optional "Xem chi tiết"
  warning: icon alert-triangle (vàng) + text
  info:    icon info (xanh) + text

Animation: slide in từ phải + fade, slide out + fade
```

---

## 3. Layout & Navigation

### 3.1 App Shell

```
┌─────────────────────────────────────────────────────────────────┐
│ TOPBAR (56px height, border-bottom)                             │
│  [Logo + Syncly]  [Search: Tìm đơn, SKU...]  [🔔 3] [Avatar ▾] │
├──────────┬──────────────────────────────────────────────────────┤
│ SIDEBAR  │ MAIN CONTENT AREA                                    │
│ (240px)  │                                                      │
│          │  Breadcrumb: Trang chủ / Đơn hàng                   │
│  Nav     │  ─────────────────────────────────                   │
│  Items   │  Page Title (22px bold)   [Action Buttons]          │
│          │                                                      │
│          │  Content                                             │
│          │                                                      │
│          │                                                      │
└──────────┴──────────────────────────────────────────────────────┘
```

### 3.2 Topbar

```
Height: 56px
bg: white (light) / --color-bg-secondary (dark)
border-bottom: 1px solid --color-neutral-200
padding: 0 24px
position: sticky, z-index 100

Left section:
  Logo Syncly: icon 24px + text "Syncly" 16px semibold primary-600
  Separator: 1px vertical divider neutral-200, height 20px
  Global search: input 280px, placeholder "Tìm đơn hàng, SKU, khách hàng..."

Right section (gap 8px):
  Connection status badge:
    Khi tất cả sàn OK: chấm xanh nhỏ + "Đã kết nối"
    Khi có sàn lỗi: icon warning cam + "1 sàn bị ngắt"
  Notification bell: icon + badge đỏ (số thông báo chưa đọc, max "99+")
  Avatar dropdown:
    Avatar: 32px circle, initials nếu chưa có ảnh
    Dropdown: Hồ sơ / Cài đặt / Đăng xuất
```

### 3.3 Sidebar

```
Width: 240px (expanded) / 56px (collapsed)
bg: white (light) / --color-bg-secondary (dark)
border-right: 1px solid --color-neutral-200
padding: 8px 0
position: sticky, height 100vh - 56px

Toggle button: cuối sidebar, icon chevron-left/right

Nav Item (expanded):
  height: 36px
  padding: 0 12px
  gap: 10px
  border-radius: 6px (trong padding 4px)
  icon: 18px, neutral-500
  label: 14px medium, neutral-700

  hover: bg neutral-100, icon+text neutral-900
  active: bg primary-50, icon primary-600, text primary-700 semibold
          left accent bar: 3px solid primary-600, radius-right 2px

Nav Item (collapsed):
  Chỉ hiện icon 20px, căn giữa
  Tooltip hiện label khi hover

Nav Groups:
  Group label: 11px / semibold / neutral-400 / uppercase
               padding: 16px 16px 4px, KHÔNG có hover state

Navigation structure:
  ─ Tổng quan          (icon: grid-2x2)
  ─ Đơn hàng           (icon: package)    [badge số đơn mới]
  ─ Tồn kho            (icon: box)        [badge cảnh báo nếu có]
  ─ Sản phẩm           (icon: tag)
  ─ Vận chuyển         (icon: truck)
  ─ Báo cáo            (icon: bar-chart-2)
  ────────────────────
  QUẢN LÝ
  ─ Kết nối sàn        (icon: plug-2)
  ─ Thông báo          (icon: bell)
  ─ Cài đặt            (icon: settings)
```

### 3.4 Mobile Navigation

```
Thay sidebar bằng bottom nav bar (56px height)
5 tabs: Tổng quan / Đơn hàng / Tồn kho / Báo cáo / Cài đặt
bg: white, border-top 1px neutral-200, shadow (ngược)
Icon 22px + label 11px, selected: primary-600
```

---

## 4. Màn Hình Chi Tiết

### 4.1 Màn Hình: Tổng Quan (Dashboard)

```
URL: /dashboard
Page Title: "Tổng quan"
Sub: Thứ Ba, 07/06/2026 — cập nhật lúc 08:42

━━━ ROW 1: Metric Cards (4 cards ngang) ━━━
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ Đơn hôm nay │ │ Doanh thu   │ │ Đơn cần xử  │ │ Tỷ lệ hoàn  │
│             │ │ hôm nay     │ │ lý           │ │             │
│     142     │ │  8.450.000đ │ │     23      │ │    2.1%     │
│  ↑ +18%     │ │  ↑ +24%     │ │ cần tạo vận │ │  ↓ -0.3%    │
│ so hôm qua  │ │ so hôm qua  │ │ đơn         │ │ so tháng tr │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘

Icon cards:
  Đơn hôm nay:  icon package,     bg blue-50
  Doanh thu:    icon trending-up,  bg green-50
  Đơn cần xử:  icon alert-circle, bg orange-50
  Tỷ lệ hoàn:  icon rotate-ccw,   bg red-50

━━━ ROW 2: Biểu đồ + Sàn breakdown ━━━
┌───────────────────────────────────────┐ ┌────────────────────┐
│ Doanh thu 7 ngày gần nhất             │ │ Theo sàn           │
│ (Line chart, 2 lines: Shopee + TikTok)│ │                    │
│                                       │ │ 🔴 Shopee   62%    │
│  [7 ngày] [30 ngày] [Tháng này]      │ │ ████████▌  5.2M    │
│                                       │ │                    │
│                                       │ │ ⚫ TikTok   38%    │
│                                       │ │ █████▌     3.2M    │
└───────────────────────────────────────┘ └────────────────────┘

Chart spec:
  Line chart dùng Recharts hoặc Chart.js
  Shopee: màu #FF5722, TikTok: màu #000000
  Tooltip khi hover: card nổi, hiện ngày + doanh thu từng sàn
  Y-axis: format "8.4M" (rút gọn)
  Grid lines: dashed, neutral-100

━━━ ROW 3: Đơn hàng mới nhất ━━━
Table "Đơn hàng gần nhất" — 10 rows, không pagination
Columns: Mã đơn / Sàn / Khách hàng / Sản phẩm / Giá trị / Trạng thái / Thời gian
Link "Xem tất cả →" góc phải header

━━━ ROW 4: Cảnh báo tồn kho (nếu có) ━━━
Alert banner warning: "5 sản phẩm sắp hết hàng — Xem ngay →"
Chỉ hiện khi có sản phẩm tồn kho < threshold
```

### 4.2 Màn Hình: Danh Sách Đơn Hàng

```
URL: /orders
Page Title: "Đơn hàng"

━━━ TOOLBAR ━━━
[🔍 Tìm kiếm đơn hàng, tên KH, SĐT...]    [Filters ▾] [Xuất Excel] [Tạo vận đơn (n)]

━━━ FILTER BAR (hiện khi click Filters) ━━━
Sàn:     [Tất cả ▾] [Shopee] [TikTok Shop]
Trạng:   [Tất cả ▾] [Chờ xử lý] [Đã xác nhận] [Đang giao] [Đã giao] [Đã hủy]
Ngày:    [Hôm nay ▾] — date range picker
Shop:    [Tất cả shop ▾]
[Áp dụng]  [Xóa bộ lọc]

━━━ STATUS TABS (quick filter) ━━━
[Tất cả 342] [Cần xử lý 23] [Đang giao 87] [Đã giao 201] [Đã hủy 31]
Active tab: border-bottom 2px primary-600, text primary-600

━━━ TABLE ━━━
Columns:
┌───┬──────────────┬──────────┬────────────────────┬───────────┬──────────────┬────────────┬─────────┐
│ ☐ │ Mã đơn       │ Sàn      │ Khách hàng         │ Sản phẩm  │ Giá trị      │ Trạng thái │ Ngày    │
├───┼──────────────┼──────────┼────────────────────┼───────────┼──────────────┼────────────┼─────────┤
│ ☐ │ #SH-20240607 │ 🔴Shopee │ Nguyễn Văn A       │ Áo thun   │ 250.000đ     │ ● Đang giao│ 2 phút  │
│   │              │          │ 0912 345 678        │ +2 khác   │              │            │ trước   │
└───┴──────────────┴──────────┴────────────────────┴───────────┴──────────────┴────────────┴─────────┘

Column specs:
  Checkbox: 40px
  Mã đơn: 140px — monospace font, link click mở drawer
  Sàn: 90px — platform badge
  Khách hàng: 200px — tên (14px) + SĐT (12px neutral-500 dưới)
  Sản phẩm: 180px — tên SP đầu tiên + "+N khác" nếu nhiều
  Giá trị: 110px — bold, căn phải
  Trạng thái: 130px — status badge
  Ngày: 100px — relative time ("2 phút trước"), tooltip hiện datetime đầy đủ

Row hover: hiện action buttons bên phải
  [👁 Xem] [🚚 Tạo vận đơn] [···]

Bulk action bar (hiện khi chọn ≥1 row):
  bg primary-600, text white, fixed bottom
  "Đã chọn 5 đơn" [Tạo vận đơn] [Xuất] [Hủy chọn]

━━━ PAGINATION ━━━
"Hiển thị 1–20 của 342 đơn"    [20 / trang ▾]    [< 1 2 3 ... 18 >]
```

### 4.3 Màn Hình: Chi Tiết Đơn Hàng (Drawer)

```
Trigger: Click vào row đơn hàng → slide-in drawer từ phải (480px)

━━━ DRAWER HEADER ━━━
[← Đóng]  #SH-20240607-001234   [Tạo vận đơn]  [···]
           🔴 Shopee · Shop Áo Thun Việt

━━━ STATUS TIMELINE ━━━
Horizontal timeline với 5 steps:
  [✓ Đặt hàng] ──── [✓ Xác nhận] ──── [● Đang giao] ──── [○ Đã giao] ──── [○ Hoàn tất]
  Completed: icon check, filled, primary-600
  Current:   icon circle-dot, primary-600, pulsing animation nhẹ
  Upcoming:  icon circle, neutral-300

━━━ INFO SECTIONS ━━━

Section "Thông tin khách hàng"
  Tên:         Nguyễn Văn An
  SĐT:         0912 345 678  [📋 Copy]
  Địa chỉ:     123 Nguyễn Trãi, P.2, Q.5, TP.HCM  [📋 Copy]

Section "Sản phẩm đặt mua"
  Table nhỏ:
  ┌─────────────────────────┬────┬──────────┬──────────┐
  │ Sản phẩm                │ SL │ Đơn giá  │ Thành tiền│
  ├─────────────────────────┼────┼──────────┼──────────┤
  │ Áo thun basic navy M    │  2 │ 120.000đ │ 240.000đ │
  │ Áo thun basic white L   │  1 │ 120.000đ │ 120.000đ │
  └─────────────────────────┴────┴──────────┴──────────┘
  Phí ship:                               30.000đ
  Giảm giá:                              -20.000đ
  ────────────────────────────────────────────────
  Tổng cộng:                             370.000đ

Section "Vận chuyển" (nếu đã tạo vận đơn)
  Đơn vị: GHN
  Mã vận đơn: GHN-2024-XXXXXX  [📋 Copy]
  Trạng thái: Đang vận chuyển
  [Theo dõi đơn hàng ↗]

Section "Ghi chú"
  Text area inline edit, placeholder "Thêm ghi chú nội bộ..."
  Không hiển thị với khách hàng

━━━ FOOTER ━━━
[Tạo vận đơn]  [Đánh dấu đã xử lý]  nếu cần
```

### 4.4 Màn Hình: Quản Lý Tồn Kho

```
URL: /inventory
Page Title: "Tồn kho"

━━━ SUMMARY ROW ━━━
3 metric cards nhỏ hơn:
  Tổng SKU: 248    |    Sắp hết hàng (≤5): 12    |    Hết hàng (=0): 3

━━━ TOOLBAR ━━━
[🔍 Tìm SKU, tên sản phẩm]   [Tất cả sàn ▾]   [Lọc: Sắp hết hàng]   [Đồng bộ lại ↺]

━━━ TABLE ━━━
Columns:
┌───┬──────────────────────┬─────────┬──────────┬──────────┬──────────┬───────────┬─────────────┐
│   │ Sản phẩm             │ SKU     │ Tồn kho  │ Shopee   │ TikTok   │ Cập nhật  │ Hành động   │
├───┼──────────────────────┼─────────┼──────────┼──────────┼──────────┼───────────┼─────────────┤
│   │ [img] Áo thun navy M │ AT-N-M  │  [23]    │  12      │  11      │ 5 phút tr │ [Sửa] [···] │
│   │ [img] Áo thun navy S │ AT-N-S  │  [ 3]⚠  │   1      │   2      │ 2 giờ tr  │ [Sửa] [···] │
│   │ [img] Áo thun navy L │ AT-N-L  │  [ 0]🔴 │   0      │   0      │ 1 ngày tr │ [Sửa] [···] │
└───┴──────────────────────┴─────────┴──────────┴──────────┴──────────┴───────────┴─────────────┘

Tồn kho cell:
  Giá trị trong input nhỏ, inline editable
  > 10:  text neutral-900
  ≤ 10:  text warning-500 + icon ⚠
  = 0:   text danger-500 + bg danger-100

Inline edit tồn kho:
  Click vào số → input active (border primary-600)
  [Enter] hoặc blur → save, hiện toast "Đã cập nhật tồn kho"
  Propagate sang cả hai sàn tự động

━━━ LỊCH SỬ THAY ĐỔI (Drawer phải) ━━━
Hiện khi click icon clock / "Xem lịch sử"
Timeline log:
  - 08:42 — Trừ 2 (Đơn #SH-001) — còn 23
  - 07:15 — Trừ 1 (Đơn #TT-002) — còn 25
  - Hôm qua 23:00 — Nhập hàng +50 — còn 26
```

### 4.5 Màn Hình: Kết Nối Sàn

```
URL: /settings/connections
Page Title: "Kết nối sàn"

━━━ CONNECTED SHOPS ━━━
Card mỗi shop đã kết nối:
┌──────────────────────────────────────────────────────────┐
│  🔴 [Shopee logo]  Shop Áo Thun Việt                    │
│  Shop ID: 123456789                                      │
│  ● Đang hoạt động  ·  Đồng bộ lúc 08:42                │
│                             [Ngắt kết nối]  [Đồng bộ ↺] │
└──────────────────────────────────────────────────────────┘

Status indicator:
  ● Đang hoạt động:  chấm xanh pulse
  ⚠ Token sắp hết:   chấm vàng
  ✗ Mất kết nối:     chấm đỏ + banner "Kết nối lại ngay"

━━━ THÊM SHOP MỚI ━━━
"+ Kết nối shop mới"
  Grid 2 platform cards:
  ┌─────────────────────┐  ┌─────────────────────┐
  │  🔴 Shopee          │  │  ⚫ TikTok Shop      │
  │  Kết nối shop       │  │  Kết nối shop        │
  │  Shopee của bạn     │  │  TikTok Shop         │
  │  [Kết nối →]        │  │  [Kết nối →]         │
  └─────────────────────┘  └─────────────────────┘
  (Lazada, Tiki: "Sắp ra mắt" — mờ, không click được)

OAuth flow:
  Click "Kết nối →" → Modal xác nhận → Redirect sang trang sàn
  Sau khi xác thực: redirect về, hiện toast success, card shop mới xuất hiện
```

### 4.6 Màn Hình: Báo Cáo

```
URL: /reports
Page Title: "Báo cáo"

━━━ FILTER BAR ━━━
[Tất cả sàn ▾]   [30 ngày qua ▾: date range]   [Xuất Excel ↓]

━━━ ROW 1: 4 Metric Cards ━━━
(Tương tự dashboard nhưng cho khoảng thời gian đã chọn)
Tổng đơn | Tổng doanh thu | Đơn hoàn | AOV (giá trị đơn TB)

━━━ ROW 2: Biểu đồ doanh thu theo ngày ━━━
Bar chart (grouped bars: Shopee vs TikTok cùng ngày)
Chú thích: ■ Shopee  ■ TikTok Shop
Hover tooltip: ngày + doanh thu từng sàn + tổng

━━━ ROW 3: 2 biểu đồ nhỏ ━━━
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ Phân bổ theo sàn (Pie chart) │  │ Trạng thái đơn (Donut chart) │
│                              │  │                              │
│    Shopee 62%                │  │    Đã giao 59%               │
│    TikTok 38%                │  │    Đang giao 25%             │
│                              │  │    Đã hủy 9%  Khác 7%       │
└──────────────────────────────┘  └──────────────────────────────┘

━━━ ROW 4: Top sản phẩm ━━━
Table "Top 10 sản phẩm bán chạy"
Columns: Hạng / Sản phẩm / Đã bán / Doanh thu / % tổng doanh thu
Hạng 1–3: có icon medal vàng/bạc/đồng
Progress bar nhỏ ở cột "% tổng" để visualize
```

### 4.7 Màn Hình: Tạo Vận Đơn (Modal)

```
Trigger: Button "Tạo vận đơn" từ nhiều điểm khác nhau

Modal size: lg (720px)
Title: "Tạo vận đơn" + số đơn được chọn

━━━ STEP 1/2: Chọn đơn vị vận chuyển ━━━
(Nếu tạo từ chi tiết đơn — bỏ qua step này)

Nếu tạo hàng loạt:
  Table đơn đã chọn (compact, 3 columns: Mã đơn / KH / Giá trị)
  Max height 200px, scrollable

━━━ STEP 2/2: Cấu hình vận đơn ━━━
Carrier selection (radio cards):
  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
  │  GHN        │  │  GHTK       │  │  Viettel    │
  │  ─────────  │  │  ─────────  │  │  Post       │
  │  18.000đ    │  │  15.500đ    │  │  16.000đ    │
  │  Giao 1–2   │  │  Giao 1–3   │  │  Giao 2–3   │
  │  ngày       │  │  ngày       │  │  ngày       │
  └─────────────┘  └─────────────┘  └─────────────┘
  Selected: border primary-600, bg primary-50

Ghi chú giao hàng: textarea
Cho phép mở rộng: toggle "Tùy chọn nâng cao"
  - Yêu cầu thử hàng: toggle
  - COD: đã tự điền từ đơn hàng
  - Khối lượng / Kích thước

Footer:
  [Hủy]  [Tạo vận đơn và in]  [Tạo vận đơn]

━━━ AFTER SUCCESS ━━━
Toast: "Đã tạo 5 vận đơn thành công"
Bulk action: "Tải về tất cả PDF" / "In ngay"
```

---

## 5. Responsive Behavior

### 5.1 Tablet (768px – 1279px)

```
Sidebar: collapsed thành icon-only (56px)
  - Label ẩn, chỉ hiện icon
  - Hover: tooltip hiện label
  - Click logo: toggle expanded overlay

Tables: 
  - Ẩn bớt cột (chỉ giữ: Mã đơn, Khách hàng, Giá trị, Trạng thái)
  - Horizontal scroll nếu quá rộng

Dashboard grid: 2x2 thay vì 1x4 metric cards
```

### 5.2 Mobile (< 768px)

```
Navigation: Bottom tab bar (5 tabs)
Sidebar: Ẩn hoàn toàn, chỉ có bottom nav

Tables → Card list:
  Mỗi row thành một card dọc:
  ┌─────────────────────────────────┐
  │ #SH-20240607  🔴 Shopee        │
  │ Nguyễn Văn An · 0912 345 678   │
  │ Áo thun basic +2 · 370.000đ    │
  │ ● Đang giao  ·  2 phút trước   │
  └─────────────────────────────────┘

Metric cards: scroll ngang (horizontal scroll snap)

Drawer → Full screen modal trên mobile

Topbar:
  Logo + tên (ẩn search bar)
  Search: icon button, tap mở full search overlay
```

---

## 6. Dark Mode

```
Áp dụng class `dark` lên <html> element khi toggle

Key overrides:
  bg trang:      neutral-50 → #0D1117
  bg sidebar:    white → #161B22
  bg card:       white → #1C2128
  bg input:      white → #161B22
  border:        neutral-200 → #30363D
  text primary:  neutral-900 → #E6EDF3
  text muted:    neutral-500 → #8B949E
  row hover:     neutral-50 → rgba(255,255,255,0.04)
  row selected:  primary-50 → #0C2D6B

Chart colors: giữ nguyên (đủ contrast trên nền tối)
Status badge: giữ nguyên màu bg, điều chỉnh text độ sáng
```

---

## 7. States & Micro-interactions

### 7.1 Loading States

```
Page load đầu tiên:
  Skeleton toàn trang — không dùng spinner giữa trang

Table data loading:
  4–6 skeleton rows (animated shimmer từ trái sang phải)
  Shimmer: bg gradient neutral-100 → neutral-200 → neutral-100

Button loading:
  Text ẩn, spinner 14px xuất hiện ở giữa
  Disabled trong khi loading

Metric card loading:
  Số thay bằng skeleton block 60x28px

Sync indicator (topbar):
  Icon rotate animation khi đang đồng bộ
```

### 7.2 Empty States

```
Chưa kết nối sàn:
  Icon: plug-off 48px, neutral-300
  Title: "Bắt đầu bằng cách kết nối sàn"
  Sub: "Kết nối Shopee hoặc TikTok Shop để đồng bộ đơn hàng tự động"
  CTA: [Kết nối ngay →]

Không có đơn hàng (đã kết nối):
  Icon: package 48px, neutral-300
  Title: "Chưa có đơn hàng nào"
  Sub: "Đơn hàng mới sẽ xuất hiện ở đây khi có khách đặt"

Không có kết quả tìm kiếm:
  Icon: search-x 48px
  Title: "Không tìm thấy kết quả"
  Sub: 'Thử tìm với từ khóa khác hoặc xóa bộ lọc'
  CTA: [Xóa bộ lọc]

Tồn kho hết hàng:
  Cả row có bg danger-50
```

### 7.3 Animations

```
Nguyên tắc:
  - Functional only — animation phải có lý do rõ ràng
  - Duration: 100–200ms cho micro, 200–300ms cho transition
  - Easing: ease-out cho enter, ease-in cho exit
  - Tôn trọng prefers-reduced-motion

Specific animations:
  Sidebar collapse/expand: 200ms ease-in-out, slide
  Drawer open: 220ms ease-out, translateX(100%) → 0
  Modal open: 150ms ease-out, scale(0.95) + opacity → 1
  Toast enter: 200ms ease-out, translateX(100%) → 0
  Toast exit: 150ms ease-in, opacity → 0
  Row highlight (mới): 1s fade từ primary-50 → transparent (đơn mới đến)
  Sync button: rotate animation khi đang sync
  Status badge: pulse animation nhẹ cho trạng thái "Đang giao"
  Number change (metric): count-up animation 600ms khi data load xong
```

---

## 8. Stitch Prompt Guide

Khi dùng file này trong Stitch, sử dụng các prompt theo thứ tự sau:

```
1. Design System:
   "Create a design system for Syncly SaaS app based on the tokens in Section 1.
    Enterprise style like Linear/Retool. Light + dark mode. Primary #0F4CDB, accent #FF5C00."

2. Component Library:
   "Build the component library from Section 2: buttons, inputs, table, badges, cards, modals.
    Show all states: default, hover, active, disabled, loading, error."

3. App Shell:
   "Design the app shell from Section 3: topbar 56px + sidebar 240px + main content.
    Show desktop expanded and collapsed sidebar states."

4. Per screen (lần lượt):
   "Design the Dashboard screen (Section 4.1) using the tokens and components defined.
    Show light mode. Use realistic Vietnamese data: seller names, amounts in VND."

   "Design the Orders List screen (Section 4.2)..."
   "Design the Order Detail drawer (Section 4.3)..."
   ...

5. Responsive:
   "Show the Orders screen in tablet (768px) and mobile (375px) views per Section 5."

6. Dark mode:
   "Convert the Dashboard to dark mode using the dark tokens in Section 6."
```

---

## 9. Assets & Icons

```
Icon library: Lucide Icons (consistent, outline style, 16/18/20/24px)
  Dùng nhất quán một thư viện duy nhất — KHÔNG mix với Heroicons hay Font Awesome

Platform logos:
  Shopee: dùng màu chính thức #FF5722
  TikTok: dùng màu đen #000000
  Lazada: #0F146B
  Lưu ý: KHÔNG dùng logo chính thức của các sàn trong thiết kế prototype
          Thay bằng chữ viết tắt có màu: [S], [T], [L]

Product images trong table:
  Placeholder: bg neutral-100, icon image 16px neutral-400
  Size: 36x36px, radius 4px, object-fit cover

Avatar:
  Nếu có ảnh: circle 32px
  Nếu không: initials 2 chữ cái, bg primary-100, text primary-600
```

---

*File này là nguồn tham chiếu duy nhất cho toàn bộ UI. Mọi quyết định thiết kế không được đề cập phải tuân theo hệ thống token đã định nghĩa trong Section 1.*
