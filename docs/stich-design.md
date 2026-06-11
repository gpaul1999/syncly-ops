<!-- Danh sách đơn hàng -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly - Đơn hàng</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=DM+Sans:wght@600;700&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#003ab3",
                        "danger": "#DC2626",
                        "secondary": "#a33800",
                        "on-surface": "#191b24",
                        "outline": "#747686",
                        "on-primary-container": "#c7d1ff",
                        "secondary-fixed": "#ffdbce",
                        "on-tertiary-fixed": "#3a0b00",
                        "on-secondary-fixed-variant": "#802a00",
                        "on-tertiary-container": "#ffc6b5",
                        "primary-fixed-dim": "#b6c4ff",
                        "tertiary-fixed": "#ffdbd0",
                        "border-dark": "#30363D",
                        "primary": "#0037ab",
                        "on-tertiary-fixed-variant": "#842500",
                        "surface-container-lowest": "#ffffff",
                        "inverse-on-surface": "#f0f0fc",
                        "tertiary-container": "#a73100",
                        "outline-variant": "#c3c5d7",
                        "on-primary-fixed": "#001550",
                        "on-secondary": "#ffffff",
                        "surface-container-low": "#f3f2ff",
                        "error": "#ba1a1a",
                        "on-error-container": "#93000a",
                        "success": "#16A34A",
                        "secondary-fixed-dim": "#ffb59a",
                        "bg-dark-secondary": "#161B22",
                        "inverse-surface": "#2e3039",
                        "on-secondary-container": "#fffbff",
                        "on-error": "#ffffff",
                        "surface": "#faf8ff",
                        "surface-container-highest": "#e2e1ed",
                        "inverse-primary": "#b6c4ff",
                        "tertiary": "#7e2300",
                        "primary-container": "#0f4cdb",
                        "secondary-container": "#cd4800",
                        "surface-tint": "#1850df",
                        "surface-container": "#ededf9",
                        "bg-dark-primary": "#0D1117",
                        "error-container": "#ffdad6",
                        "on-secondary-fixed": "#370e00",
                        "background": "#faf8ff",
                        "tertiary-fixed-dim": "#ffb59e",
                        "on-tertiary": "#ffffff",
                        "on-primary": "#ffffff",
                        "surface-dim": "#d9d9e5",
                        "surface-bright": "#faf8ff",
                        "primary-fixed": "#dce1ff",
                        "on-surface-variant": "#434655",
                        "bg-dark-elevated": "#1C2128",
                        "warning": "#D97706",
                        "surface-variant": "#e2e1ed"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "container-padding": "24px",
                        "sidebar-width": "240px",
                        "base-unit": "4px",
                        "sidebar-collapsed": "56px",
                        "topbar-height": "56px"
                    },
                    "fontFamily": {
                        "headline-xl": ["DM Sans"],
                        "body-sm": ["Inter"],
                        "caption-xs": ["Inter"],
                        "label-sm": ["Inter"],
                        "headline-lg": ["DM Sans"],
                        "headline-3xl": ["DM Sans"],
                        "label-md": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "headline-2xl": ["DM Sans"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}]
                    }
                }
            }
        }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #F9FAFB; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E1ED; border-radius: 10px; }
        .active-tab { position: relative; color: #0037ab; font-weight: 600; }
        .active-tab::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background-color: #0037ab; }
    </style>
</head>
<body class="bg-background text-on-surface">
<!-- SideNavBar (Shared Component) -->
<aside class="w-sidebar-width h-screen fixed left-0 top-0 bg-surface border-r border-outline-variant flex flex-col h-full py-4 z-50">
<div class="px-6 mb-8 flex items-center gap-3">
<div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
<span class="material-symbols-outlined text-[20px]" data-icon="sync">sync</span>
</div>
<div>
<h1 class="font-headline-xl text-headline-xl font-bold text-on-surface">Syncly Ops</h1>
<p class="text-[11px] uppercase tracking-wider text-outline font-bold">Enterprise Tier</p>
</div>
</div>
<nav class="flex-1 px-3 space-y-1">
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-primary border-l-[3px] border-primary bg-surface-container-low font-label-md text-label-md rounded-r-lg transition-all" href="#">
<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
<span>Orders</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span>Inventory</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="inventory">inventory</span>
<span>Products</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="local_shipping">local_shipping</span>
<span>Shipping</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
<span>Reports</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
<span>Settings</span>
</a>
</nav>
<div class="mt-auto px-3 space-y-1 border-t border-outline-variant pt-4">
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="support_agent">support_agent</span>
<span>Support</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
<span>Account</span>
</a>
</div>
</aside>
<!-- Main Content Area -->
<main class="ml-sidebar-width min-h-screen">
<!-- TopNavBar (Shared Component) -->
<header class="h-topbar-height w-full sticky top-0 z-40 bg-surface flex items-center justify-between px-container-padding border-b border-outline-variant">
<div class="flex items-center gap-4 flex-1">
<h2 class="font-headline-lg text-headline-lg font-bold text-primary">Đơn hàng</h2>
<div class="relative w-full max-w-md ml-4">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]" data-icon="search">search</span>
<input class="w-full bg-surface-container-lowest border-outline-variant rounded-lg pl-10 pr-4 py-1.5 font-body-sm text-body-sm focus:ring-1 focus:ring-primary focus:border-primary" placeholder="Tìm kiếm mã đơn, khách hàng..." type="text"/>
</div>
</div>
<div class="flex items-center gap-3">
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="help">help</span>
</button>
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
<div class="h-8 w-8 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden">
<img alt="User profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJwk3tjROALbwg4bt27ql7wP-piR6GreYQz1rENhHvwbRpbBdv3JHI1TVr16vSp22RRIBtIgXj61woT6wFpQPnzdZOe92zhJ6s4MAGv8rxCHBGymp1xW7Qe5LNIr5ObaeuakfOwENPNrAAKGNHyFmLSFDyT7DRtozuGQ6_8xiQK1fe5w-1YfzmR4UacotWhiRa6Ai-7B9fr9E4KJI59f25hTt7wLYGT14m_XaJFw22O2TFnWB2dio5fQFmz9B5rkIUVY6gOowZoiY"/>
</div>
</div>
</header>
<!-- Content Canvas -->
<div class="p-container-padding">
<!-- Stats Summary Cards (High-End Design) -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
<div class="bg-surface p-5 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="relative z-10">
<p class="font-label-sm text-label-sm text-outline mb-1">Tổng giá trị hôm nay</p>
<h3 class="font-headline-2xl text-headline-2xl text-primary">42.850.000đ</h3>
<div class="flex items-center gap-1 mt-2 text-success">
<span class="material-symbols-outlined text-[16px]" data-icon="trending_up">trending_up</span>
<span class="font-caption-xs text-caption-xs font-bold">+12.4% so với hôm qua</span>
</div>
</div>
<div class="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[80px]" data-icon="payments">payments</span>
</div>
</div>
<div class="bg-surface p-5 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="relative z-10">
<p class="font-label-sm text-label-sm text-outline mb-1">Đơn hàng mới</p>
<h3 class="font-headline-2xl text-headline-2xl text-secondary">23</h3>
<div class="flex items-center gap-1 mt-2 text-warning">
<span class="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
<span class="font-caption-xs text-caption-xs font-bold">5 đơn chưa xác nhận</span>
</div>
</div>
<div class="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[80px]" data-icon="new_releases">new_releases</span>
</div>
</div>
<div class="bg-surface p-5 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="relative z-10">
<p class="font-label-sm text-label-sm text-outline mb-1">Tỷ lệ hoàn thành</p>
<h3 class="font-headline-2xl text-headline-2xl text-on-surface">94.2%</h3>
<div class="w-full bg-surface-container-highest h-1.5 rounded-full mt-3">
<div class="bg-success h-1.5 rounded-full" style="width: 94.2%"></div>
</div>
</div>
<div class="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[80px]" data-icon="task_alt">task_alt</span>
</div>
</div>
<div class="bg-surface p-5 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="relative z-10">
<p class="font-label-sm text-label-sm text-outline mb-1">Thời gian xử lý TB</p>
<h3 class="font-headline-2xl text-headline-2xl text-on-surface">18 phút</h3>
<div class="flex items-center gap-1 mt-2 text-success">
<span class="material-symbols-outlined text-[16px]" data-icon="arrow_downward">arrow_downward</span>
<span class="font-caption-xs text-caption-xs font-bold">-4 phút (Tuần này)</span>
</div>
</div>
<div class="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[80px]" data-icon="timer">timer</span>
</div>
</div>
</div>
<!-- Table Section -->
<div class="bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col">
<!-- Toolbar & Tabs -->
<div class="flex flex-col border-b border-outline-variant">
<div class="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-container-lowest">
<div class="flex items-center gap-4">
<div class="relative">
<button class="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-lg bg-surface hover:bg-surface-container-low transition-colors text-label-sm font-label-sm text-on-surface-variant">
<span class="material-symbols-outlined text-[18px]" data-icon="filter_list">filter_list</span>
                                    Bộ lọc
                                </button>
</div>
<div class="h-4 w-px bg-outline-variant"></div>
<button class="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-lg bg-surface hover:bg-surface-container-low transition-colors text-label-sm font-label-sm text-on-surface-variant">
<span class="material-symbols-outlined text-[18px]" data-icon="download">download</span>
                                Xuất file
                            </button>
</div>
<div class="flex items-center gap-2">
<button class="bg-primary text-white px-4 py-2 rounded-lg font-label-sm text-label-sm flex items-center gap-2 hover:bg-primary-container transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="add">add</span>
                                Tạo đơn mới
                            </button>
</div>
</div>
<div class="flex items-center gap-8 px-6 overflow-x-auto custom-scrollbar">
<button class="py-4 text-label-sm font-label-sm whitespace-nowrap active-tab">Tất cả 342</button>
<button class="py-4 text-label-sm font-label-sm whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors">Cần xử lý 23</button>
<button class="py-4 text-label-sm font-label-sm whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors">Đang giao 87</button>
<button class="py-4 text-label-sm font-label-sm whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors">Đã giao 201</button>
<button class="py-4 text-label-sm font-label-sm whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors">Đã hủy 31</button>
</div>
</div>
<!-- Table Content -->
<div class="overflow-x-auto custom-scrollbar">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low">
<th class="py-3 px-4 border-b border-outline-variant w-10">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Mã đơn</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Sàn</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Khách hàng</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Sản phẩm</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider text-right">Tổng tiền</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Trạng thái</th>
<th class="py-3 px-4 border-b border-outline-variant text-[11px] font-bold text-outline uppercase tracking-wider">Ngày tạo</th>
<th class="py-3 px-4 border-b border-outline-variant"></th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Order 1 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-3 px-4">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</td>
<td class="py-3 px-4 font-code-sm text-code-sm text-primary-container font-medium">#ORD-58210</td>
<td class="py-3 px-4">
<span class="inline-flex items-center gap-1 bg-[#EE4D2D]/10 text-[#EE4D2D] px-2 py-0.5 rounded-full text-[11px] font-bold">
<span class="material-symbols-outlined text-[14px]" data-icon="shopping_bag">shopping_bag</span>
                                        Shopee
                                    </span>
</td>
<td class="py-3 px-4">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface">Nguyễn Văn A</span>
<span class="font-caption-xs text-caption-xs text-outline">0901234xxx</span>
</div>
</td>
<td class="py-3 px-4">
<span class="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px] block">Bàn phím cơ AKKO 3087 v2... (+2)</span>
</td>
<td class="py-3 px-4 text-right">
<span class="font-label-md text-label-md font-bold text-on-surface">1.250.000đ</span>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center bg-warning/10 text-warning px-2 py-1 rounded-full text-[11px] font-bold">Chờ xử lý</span>
</td>
<td class="py-3 px-4">
<span class="font-caption-xs text-caption-xs text-outline">12:30 20/05/2024</span>
</td>
<td class="py-3 px-4 text-right">
<button class="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-container-high rounded transition-all">
<span class="material-symbols-outlined text-[20px]" data-icon="more_vert">more_vert</span>
</button>
</td>
</tr>
<!-- Order 2 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-3 px-4">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</td>
<td class="py-3 px-4 font-code-sm text-code-sm text-primary-container font-medium">#ORD-58209</td>
<td class="py-3 px-4">
<span class="inline-flex items-center gap-1 bg-black/10 text-black px-2 py-0.5 rounded-full text-[11px] font-bold">
<span class="material-symbols-outlined text-[14px]" data-icon="music_video">music_video</span>
                                        TikTok Shop
                                    </span>
</td>
<td class="py-3 px-4">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface">Trần Thị B</span>
<span class="font-caption-xs text-caption-xs text-outline">0988776xxx</span>
</div>
</td>
<td class="py-3 px-4">
<span class="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px] block">Chuột không dây Logitech MX...</span>
</td>
<td class="py-3 px-4 text-right">
<span class="font-label-md text-label-md font-bold text-on-surface">2.450.000đ</span>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center bg-primary/10 text-primary px-2 py-1 rounded-full text-[11px] font-bold">Đã xác nhận</span>
</td>
<td class="py-3 px-4">
<span class="font-caption-xs text-caption-xs text-outline">11:15 20/05/2024</span>
</td>
<td class="py-3 px-4 text-right">
<button class="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-container-high rounded transition-all">
<span class="material-symbols-outlined text-[20px]" data-icon="more_vert">more_vert</span>
</button>
</td>
</tr>
<!-- Order 3 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-3 px-4">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</td>
<td class="py-3 px-4 font-code-sm text-code-sm text-primary-container font-medium">#ORD-58208</td>
<td class="py-3 px-4">
<span class="inline-flex items-center gap-1 bg-[#EE4D2D]/10 text-[#EE4D2D] px-2 py-0.5 rounded-full text-[11px] font-bold">
<span class="material-symbols-outlined text-[14px]" data-icon="shopping_bag">shopping_bag</span>
                                        Shopee
                                    </span>
</td>
<td class="py-3 px-4">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface">Lê Hoàng C</span>
<span class="font-caption-xs text-caption-xs text-outline">0932221xxx</span>
</div>
</td>
<td class="py-3 px-4">
<span class="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px] block">Tai nghe Sony WH-1000XM5</span>
</td>
<td class="py-3 px-4 text-right">
<span class="font-label-md text-label-md font-bold text-on-surface">8.990.000đ</span>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center bg-secondary/10 text-secondary px-2 py-1 rounded-full text-[11px] font-bold">Đang giao</span>
</td>
<td class="py-3 px-4">
<span class="font-caption-xs text-caption-xs text-outline">09:45 20/05/2024</span>
</td>
<td class="py-3 px-4 text-right">
<button class="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-container-high rounded transition-all">
<span class="material-symbols-outlined text-[20px]" data-icon="more_vert">more_vert</span>
</button>
</td>
</tr>
<!-- Order 4 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-3 px-4">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</td>
<td class="py-3 px-4 font-code-sm text-code-sm text-primary-container font-medium">#ORD-58207</td>
<td class="py-3 px-4">
<span class="inline-flex items-center gap-1 bg-[#EE4D2D]/10 text-[#EE4D2D] px-2 py-0.5 rounded-full text-[11px] font-bold">
<span class="material-symbols-outlined text-[14px]" data-icon="shopping_bag">shopping_bag</span>
                                        Shopee
                                    </span>
</td>
<td class="py-3 px-4">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface">Phạm Minh D</span>
<span class="font-caption-xs text-caption-xs text-outline">0765554xxx</span>
</div>
</td>
<td class="py-3 px-4">
<span class="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px] block">Màn hình Dell UltraSharp 27...</span>
</td>
<td class="py-3 px-4 text-right">
<span class="font-label-md text-label-md font-bold text-on-surface">15.200.000đ</span>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center bg-success/10 text-success px-2 py-1 rounded-full text-[11px] font-bold">Đã giao</span>
</td>
<td class="py-3 px-4">
<span class="font-caption-xs text-caption-xs text-outline">19:20 19/05/2024</span>
</td>
<td class="py-3 px-4 text-right">
<button class="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-container-high rounded transition-all">
<span class="material-symbols-outlined text-[20px]" data-icon="more_vert">more_vert</span>
</button>
</td>
</tr>
<!-- Order 5 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-3 px-4">
<input class="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
</td>
<td class="py-3 px-4 font-code-sm text-code-sm text-primary-container font-medium">#ORD-58206</td>
<td class="py-3 px-4">
<span class="inline-flex items-center gap-1 bg-black/10 text-black px-2 py-0.5 rounded-full text-[11px] font-bold">
<span class="material-symbols-outlined text-[14px]" data-icon="music_video">music_video</span>
                                        TikTok Shop
                                    </span>
</td>
<td class="py-3 px-4">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface">Hoàng Gia E</span>
<span class="font-caption-xs text-caption-xs text-outline">0354441xxx</span>
</div>
</td>
<td class="py-3 px-4">
<span class="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px] block">Loa Bluetooth Marshall Emberton II</span>
</td>
<td class="py-3 px-4 text-right">
<span class="font-label-md text-label-md font-bold text-on-surface">4.150.000đ</span>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center bg-danger/10 text-danger px-2 py-1 rounded-full text-[11px] font-bold">Đã hủy</span>
</td>
<td class="py-3 px-4">
<span class="font-caption-xs text-caption-xs text-outline">18:05 19/05/2024</span>
</td>
<td class="py-3 px-4 text-right">
<button class="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-container-high rounded transition-all">
<span class="material-symbols-outlined text-[20px]" data-icon="more_vert">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination -->
<div class="flex items-center justify-between px-6 py-4 bg-surface-container-low border-t border-outline-variant">
<span class="font-caption-xs text-caption-xs text-outline">Hiển thị 1-10 của 342 đơn hàng</span>
<div class="flex items-center gap-2">
<button class="p-1 border border-outline-variant rounded hover:bg-surface transition-colors disabled:opacity-50" disabled="">
<span class="material-symbols-outlined text-[20px]" data-icon="chevron_left">chevron_left</span>
</button>
<div class="flex items-center gap-1">
<button class="w-8 h-8 flex items-center justify-center bg-primary text-white rounded font-label-sm text-label-sm">1</button>
<button class="w-8 h-8 flex items-center justify-center hover:bg-surface rounded font-label-sm text-label-sm">2</button>
<button class="w-8 h-8 flex items-center justify-center hover:bg-surface rounded font-label-sm text-label-sm">3</button>
<span class="px-2">...</span>
<button class="w-8 h-8 flex items-center justify-center hover:bg-surface rounded font-label-sm text-label-sm">35</button>
</div>
<button class="p-1 border border-outline-variant rounded hover:bg-surface transition-colors">
<span class="material-symbols-outlined text-[20px]" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</main>
<!-- Floating Quick Action Button -->
<div class="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50">
<div class="hidden flex flex-col gap-2 mb-2 scale-90 opacity-0 origin-bottom transition-all duration-200" id="quick-action-menu">
<button class="flex items-center gap-2 bg-surface border border-outline-variant px-4 py-2 rounded-full shadow-lg text-label-sm font-label-sm hover:bg-surface-container-low transition-colors">
<span class="material-symbols-outlined text-[18px] text-success" data-icon="print">print</span>
                In vận đơn hàng loạt
            </button>
<button class="flex items-center gap-2 bg-surface border border-outline-variant px-4 py-2 rounded-full shadow-lg text-label-sm font-label-sm hover:bg-surface-container-low transition-colors">
<span class="material-symbols-outlined text-[18px] text-primary" data-icon="sync_alt">sync_alt</span>
                Đồng bộ sàn
            </button>
</div>
<button class="w-14 h-14 bg-primary-container text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all" id="fab-toggle">
<span class="material-symbols-outlined text-[32px]" data-icon="bolt">bolt</span>
</button>
</div>
<script>
        // Simple FAB toggle interaction
        const fab = document.getElementById('fab-toggle');
        const menu = document.getElementById('quick-action-menu');
        let isOpen = false;

        fab.addEventListener('click', () => {
            isOpen = !isOpen;
            if (isOpen) {
                menu.classList.remove('hidden');
                setTimeout(() => {
                    menu.classList.remove('scale-90', 'opacity-0');
                    menu.classList.add('scale-100', 'opacity-100');
                }, 10);
            } else {
                menu.classList.remove('scale-100', 'opacity-100');
                menu.classList.add('scale-90', 'opacity-0');
                setTimeout(() => menu.classList.add('hidden'), 200);
            }
        });

        // Search bar interaction focus
        const searchInput = document.querySelector('header input');
        searchInput.addEventListener('focus', () => {
            searchInput.parentElement.classList.add('ring-2', 'ring-primary/20');
        });
        searchInput.addEventListener('blur', () => {
            searchInput.parentElement.classList.remove('ring-2', 'ring-primary/20');
        });
    </script>
</body></html>

<!-- Tổng quan Dashboard -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly - Tổng quan</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&amp;family=Inter:wght@100..900&amp;family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-primary-fixed-variant": "#003ab3",
                    "danger": "#DC2626",
                    "secondary": "#a33800",
                    "on-surface": "#191b24",
                    "outline": "#747686",
                    "on-primary-container": "#c7d1ff",
                    "secondary-fixed": "#ffdbce",
                    "on-tertiary-fixed": "#3a0b00",
                    "on-secondary-fixed-variant": "#802a00",
                    "on-tertiary-container": "#ffc6b5",
                    "primary-fixed-dim": "#b6c4ff",
                    "tertiary-fixed": "#ffdbd0",
                    "border-dark": "#30363D",
                    "primary": "#0037ab",
                    "on-tertiary-fixed-variant": "#842500",
                    "surface-container-lowest": "#ffffff",
                    "inverse-on-surface": "#f0f0fc",
                    "tertiary-container": "#a73100",
                    "outline-variant": "#c3c5d7",
                    "on-primary-fixed": "#001550",
                    "on-secondary": "#ffffff",
                    "surface-container-low": "#f3f2ff",
                    "error": "#ba1a1a",
                    "on-error-container": "#93000a",
                    "success": "#16A34A",
                    "secondary-fixed-dim": "#ffb59a",
                    "bg-dark-secondary": "#161B22",
                    "inverse-surface": "#2e3039",
                    "on-secondary-container": "#fffbff",
                    "on-error": "#ffffff",
                    "surface": "#faf8ff",
                    "surface-container-highest": "#e2e1ed",
                    "inverse-primary": "#b6c4ff",
                    "tertiary": "#7e2300",
                    "primary-container": "#0f4cdb",
                    "secondary-container": "#cd4800",
                    "surface-tint": "#1850df",
                    "surface-container": "#ededf9",
                    "bg-dark-primary": "#0D1117",
                    "error-container": "#ffdad6",
                    "on-secondary-fixed": "#370e00",
                    "background": "#faf8ff",
                    "tertiary-fixed-dim": "#ffb59e",
                    "on-tertiary": "#ffffff",
                    "on-primary": "#ffffff",
                    "surface-dim": "#d9d9e5",
                    "surface-bright": "#faf8ff",
                    "primary-fixed": "#dce1ff",
                    "on-surface-variant": "#434655",
                    "bg-dark-elevated": "#1C2128",
                    "warning": "#D97706",
                    "surface-container-high": "#e7e7f3",
                    "on-background": "#191b24",
                    "surface-variant": "#e2e1ed"
            },
            "borderRadius": {
                    "DEFAULT": "0.125rem",
                    "lg": "0.25rem",
                    "xl": "0.5rem",
                    "full": "0.75rem"
            },
            "spacing": {
                    "gutter": "16px",
                    "container-padding": "24px",
                    "sidebar-width": "240px",
                    "base-unit": "4px",
                    "sidebar-collapsed": "56px",
                    "topbar-height": "56px"
            },
            "fontFamily": {
                    "headline-xl": ["DM Sans"],
                    "body-sm": ["Inter"],
                    "caption-xs": ["Inter"],
                    "label-sm": ["Inter"],
                    "headline-lg": ["DM Sans"],
                    "headline-3xl": ["DM Sans"],
                    "label-md": ["Inter"],
                    "code-sm": ["JetBrains Mono"],
                    "headline-2xl": ["DM Sans"],
                    "body-base": ["Inter"]
            },
            "fontSize": {
                    "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                    "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                    "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                    "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                    "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                    "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                    "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                    "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                    "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}]
            }
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .metric-card { transition: transform 0.1s ease; }
        .metric-card:active { transform: scale(0.99); }
        .chart-container { height: 300px; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #c3c5d7; border-radius: 2px; }
    </style>
</head>
<body class="bg-background text-on-surface">
<!-- Sidebar -->
<aside class="w-sidebar-width h-screen fixed left-0 top-0 bg-surface border-r border-outline-variant flex flex-col h-full py-4 z-50">
<div class="px-6 mb-8 flex items-center gap-3">
<div class="w-8 h-8 bg-primary rounded flex items-center justify-center">
<span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1;">sync</span>
</div>
<div>
<h1 class="font-headline-xl text-headline-xl font-bold text-on-surface">Syncly Ops</h1>
<p class="font-caption-xs text-caption-xs text-outline">Enterprise Tier</p>
</div>
</div>
<nav class="flex-1 px-3 space-y-1">
<!-- Dashboard Active -->
<a class="flex items-center gap-3 px-3 py-2 text-primary font-bold border-l-[3px] border-primary bg-surface-container-low transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-md text-label-md">Inventory</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="inventory">inventory</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="local_shipping">local_shipping</span>
<span class="font-label-md text-label-md">Shipping</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
<span class="font-label-md text-label-md">Reports</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-100 cursor-pointer active:scale-[0.98]" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div class="mt-auto px-3 space-y-1">
<button class="w-full bg-primary text-white py-2 px-4 rounded-lg font-label-md flex items-center justify-center gap-2 mb-4 hover:bg-primary-container transition-colors">
<span class="material-symbols-outlined" style="font-size: 20px">add</span>
                New Order
            </button>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-all duration-100" href="#">
<span class="material-symbols-outlined" data-icon="support_agent">support_agent</span>
<span class="font-label-md text-label-md">Support</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-all duration-100" href="#">
<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
<span class="font-label-md text-label-md">Account</span>
</a>
</div>
</aside>
<!-- Main Content -->
<main class="ml-sidebar-width min-h-screen flex flex-col">
<!-- Top Bar -->
<header class="h-topbar-height w-full bg-surface border-b border-outline-variant flex items-center justify-between px-container-padding sticky top-0 z-40">
<div class="flex items-center gap-4">
<h2 class="font-headline-lg text-headline-lg font-bold text-primary">Tổng quan</h2>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
<input class="bg-surface-container border border-outline-variant rounded px-10 py-1 text-body-sm w-64 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Tìm kiếm đơn hàng, SKU..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="help">help</span>
</button>
<button class="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
<div class="h-8 w-8 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden">
<img class="w-full h-full object-cover" data-alt="A professional headshot of a senior operations manager in a corporate office setting. The person is wearing a crisp white dress shirt and has a focused, confident expression. The background is a slightly blurred modern office with soft morning sunlight streaming through glass windows, creating a clean, high-end business atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6Dgux99EFdOD2eNiGG0ecaGEdRAxesvFeCDSP9AlWjBfCI6J_VVq0WyVMcB935H_8KV_essm4KGVipN-7D08E9ifPMQ63pgoC-WiacxQ93KpU4EsxUm2VJARy_4oqEmgpSN31MGETiCDPk1rjDS8_EyCjcABcF4F0nvSs_iZbKW6zO-a7BsZlvVPaXMGsLvae5z5sk10c3X86nxNDX7yymZrFppSBH_1OjwDEf3y1Lz2Vt2fBSujGEUxIjLeAh9dVr3DsMTGyXP0"/>
</div>
</div>
</header>
<!-- Content Canvas -->
<div class="p-container-padding space-y-6">
<!-- Row 1: Metric Cards -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
<!-- Card 1 -->
<div class="bg-surface-container-lowest p-4 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-default group">
<div class="flex justify-between items-start mb-2">
<span class="font-label-sm text-outline">Đơn hôm nay</span>
<div class="p-1.5 bg-primary/10 rounded-lg">
<span class="material-symbols-outlined text-primary text-[20px]" style="font-variation-settings: 'FILL' 1;">shopping_bag</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="font-headline-2xl text-headline-2xl text-on-surface">142</span>
<span class="font-caption-xs text-success flex items-center">
<span class="material-symbols-outlined text-[14px]">trending_up</span>
                            18%
                        </span>
</div>
<div class="mt-4 w-full bg-surface-container-high h-1 rounded-full overflow-hidden">
<div class="bg-primary h-full w-[65%]"></div>
</div>
</div>
<!-- Card 2 -->
<div class="bg-surface-container-lowest p-4 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-default">
<div class="flex justify-between items-start mb-2">
<span class="font-label-sm text-outline">Doanh thu hôm nay</span>
<div class="p-1.5 bg-secondary/10 rounded-lg">
<span class="material-symbols-outlined text-secondary text-[20px]" style="font-variation-settings: 'FILL' 1;">payments</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="font-headline-2xl text-headline-2xl text-on-surface">8.450.000đ</span>
<span class="font-caption-xs text-success flex items-center">
<span class="material-symbols-outlined text-[14px]">trending_up</span>
                            24%
                        </span>
</div>
<div class="mt-4 flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-success"></span>
<span class="text-caption-xs text-outline">Đạt 92% mục tiêu ngày</span>
</div>
</div>
<!-- Card 3 -->
<div class="bg-surface-container-lowest p-4 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-default">
<div class="flex justify-between items-start mb-2">
<span class="font-label-sm text-outline">Đơn cần xử lý</span>
<div class="p-1.5 bg-warning/10 rounded-lg">
<span class="material-symbols-outlined text-warning text-[20px]" style="font-variation-settings: 'FILL' 1;">pending_actions</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="font-headline-2xl text-headline-2xl text-on-surface">23</span>
<span class="font-caption-xs text-outline bg-surface-container-high px-1.5 py-0.5 rounded">Ưu tiên cao</span>
</div>
<div class="mt-4 flex -space-x-2">
<div class="w-6 h-6 rounded-full border border-white bg-blue-200 flex items-center justify-center text-[10px] font-bold">JD</div>
<div class="w-6 h-6 rounded-full border border-white bg-green-200 flex items-center justify-center text-[10px] font-bold">AS</div>
<div class="w-6 h-6 rounded-full border border-white bg-surface-container-high flex items-center justify-center text-[10px] text-outline">+2</div>
</div>
</div>
<!-- Card 4 -->
<div class="bg-surface-container-lowest p-4 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-default">
<div class="flex justify-between items-start mb-2">
<span class="font-label-sm text-outline">Tỷ lệ hoàn</span>
<div class="p-1.5 bg-danger/10 rounded-lg">
<span class="material-symbols-outlined text-danger text-[20px]" style="font-variation-settings: 'FILL' 1;">assignment_return</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="font-headline-2xl text-headline-2xl text-on-surface">2.1%</span>
<span class="font-caption-xs text-success flex items-center">
<span class="material-symbols-outlined text-[14px]">trending_down</span>
                            0.3%
                        </span>
</div>
<div class="mt-4 text-caption-xs text-outline italic">Tốt hơn 15% so với tháng trước</div>
</div>
</div>
<!-- Row 2: Charts -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
<!-- Line Chart -->
<div class="lg:col-span-2 bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
<div class="flex justify-between items-center mb-6">
<div>
<h3 class="font-headline-lg text-headline-lg text-on-surface">Doanh thu 7 ngày gần nhất</h3>
<p class="font-caption-xs text-outline">Thống kê theo đơn vị triệu VNĐ</p>
</div>
<div class="flex gap-4">
<div class="flex items-center gap-2">
<span class="w-3 h-3 rounded-full bg-primary"></span>
<span class="font-caption-xs">Shopee</span>
</div>
<div class="flex items-center gap-2">
<span class="w-3 h-3 rounded-full bg-secondary"></span>
<span class="font-caption-xs">TikTok</span>
</div>
</div>
</div>
<!-- Mock Chart Visualization -->
<div class="chart-container relative flex items-end justify-between px-4">
<!-- Grid Lines -->
<div class="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none opacity-20">
<div class="border-t border-outline w-full"></div>
<div class="border-t border-outline w-full"></div>
<div class="border-t border-outline w-full"></div>
<div class="border-t border-outline w-full"></div>
</div>
<!-- Bars/Lines visualization (Simplified) -->
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 40%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 30%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 2</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 55%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 45%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 3</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 70%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 60%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 4</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 45%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 80%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 5</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 85%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 50%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 6</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 90%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 85%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">Th 7</span>
</div>
<div class="flex-1 flex flex-col items-center justify-end h-full group">
<div class="w-full flex gap-1 items-end justify-center px-2">
<div class="w-3 bg-primary rounded-t" style="height: 95%"></div>
<div class="w-3 bg-secondary rounded-t" style="height: 75%"></div>
</div>
<span class="mt-2 font-caption-xs text-outline">CN</span>
</div>
</div>
</div>
<!-- Breakdown Card -->
<div class="bg-surface-container-lowest border border-outline-variant p-6 shadow-sm flex flex-col">
<h3 class="font-headline-lg text-headline-lg text-on-surface mb-6">Theo sàn</h3>
<div class="space-y-6 flex-1">
<div>
<div class="flex justify-between font-label-sm mb-2">
<span>Shopee</span>
<span>65%</span>
</div>
<div class="h-2 bg-surface-container-high rounded-full overflow-hidden">
<div class="h-full bg-primary w-[65%]"></div>
</div>
</div>
<div>
<div class="flex justify-between font-label-sm mb-2">
<span>TikTok Shop</span>
<span>28%</span>
</div>
<div class="h-2 bg-surface-container-high rounded-full overflow-hidden">
<div class="h-full bg-secondary w-[28%]"></div>
</div>
</div>
<div>
<div class="flex justify-between font-label-sm mb-2">
<span>Lazada</span>
<span>7%</span>
</div>
<div class="h-2 bg-surface-container-high rounded-full overflow-hidden">
<div class="h-full bg-outline w-[7%]"></div>
</div>
</div>
</div>
<div class="mt-auto pt-6 border-t border-outline-variant">
<button class="w-full py-2 border border-outline-variant font-label-sm hover:bg-surface-container-low transition-colors">Chi tiết báo cáo</button>
</div>
</div>
</div>
<!-- Row 3: Data Table -->
<div class="bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden">
<div class="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface">
<h3 class="font-headline-lg text-headline-lg text-on-surface">Đơn hàng gần nhất</h3>
<button class="text-primary font-label-sm flex items-center gap-1 hover:underline">
                        Xem tất cả
                        <span class="material-symbols-outlined text-[18px]">chevron_right</span>
</button>
</div>
<div class="overflow-x-auto custom-scrollbar">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low">
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider">Mã đơn hàng</th>
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider">Khách hàng</th>
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider">Sàn</th>
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider">Giá trị</th>
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider">Trạng thái</th>
<th class="px-6 py-3 font-caption-xs text-outline uppercase tracking-wider text-right">Thao tác</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Table Rows -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-3 font-code-sm text-code-sm text-primary">ORD-29481</td>
<td class="px-6 py-3 font-body-base text-body-base">Nguyễn Văn An</td>
<td class="px-6 py-3">
<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ee4d2d]/10 text-[#ee4d2d] border border-[#ee4d2d]/20">SHOPEE</span>
</td>
<td class="px-6 py-3 font-body-base">450.000đ</td>
<td class="px-6 py-3">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-success/10 text-success border border-success/20">Thành công</span>
</td>
<td class="px-6 py-3 text-right">
<button class="p-1 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-3 font-code-sm text-code-sm text-primary">ORD-29482</td>
<td class="px-6 py-3 font-body-base text-body-base">Trần Thị Bé</td>
<td class="px-6 py-3">
<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black text-white">TIKTOK</span>
</td>
<td class="px-6 py-3 font-body-base">1.280.000đ</td>
<td class="px-6 py-3">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-warning/10 text-warning border border-warning/20">Chờ xử lý</span>
</td>
<td class="px-6 py-3 text-right">
<button class="p-1 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-3 font-code-sm text-code-sm text-primary">ORD-29483</td>
<td class="px-6 py-3 font-body-base text-body-base">Lê Hoàng Nam</td>
<td class="px-6 py-3">
<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ee4d2d]/10 text-[#ee4d2d] border border-[#ee4d2d]/20">SHOPEE</span>
</td>
<td class="px-6 py-3 font-body-base">89.000đ</td>
<td class="px-6 py-3">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary border border-primary/20">Đang giao</span>
</td>
<td class="px-6 py-3 text-right">
<button class="p-1 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-3 font-code-sm text-code-sm text-primary">ORD-29484</td>
<td class="px-6 py-3 font-body-base text-body-base">Phạm Minh Tuấn</td>
<td class="px-6 py-3">
<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black text-white">TIKTOK</span>
</td>
<td class="px-6 py-3 font-body-base">2.100.000đ</td>
<td class="px-6 py-3">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-danger/10 text-danger border border-danger/20">Đã hủy</span>
</td>
<td class="px-6 py-3 text-right">
<button class="p-1 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-3 font-code-sm text-code-sm text-primary">ORD-29485</td>
<td class="px-6 py-3 font-body-base text-body-base">Vũ Thị Lan</td>
<td class="px-6 py-3">
<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ee4d2d]/10 text-[#ee4d2d] border border-[#ee4d2d]/20">SHOPEE</span>
</td>
<td class="px-6 py-3 font-body-base">540.000đ</td>
<td class="px-6 py-3">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-success/10 text-success border border-success/20">Thành công</span>
</td>
<td class="px-6 py-3 text-right">
<button class="p-1 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<!-- Footer Info -->
<footer class="mt-auto px-container-padding py-4 border-t border-outline-variant flex justify-between items-center text-caption-xs text-outline">
<p>© 2024 Syncly Enterprise Operations. All rights reserved.</p>
<div class="flex gap-4">
<a class="hover:text-primary" href="#">Quy định bảo mật</a>
<a class="hover:text-primary" href="#">Điều khoản sử dụng</a>
</div>
</footer>
</main>
<!-- Floating Action Button for Dashboard Context -->
<button class="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-container transition-all active:scale-95 group z-50">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add</span>
<span class="absolute right-16 bg-on-surface text-white px-3 py-1.5 rounded-lg font-label-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Tạo đơn nhanh</span>
</button>
<script>
        // Simple micro-interaction for cards
        document.querySelectorAll('.metric-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.borderColor = 'var(--primary)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.borderColor = 'var(--outline-variant)';
            });
        });

        // Initialize tooltips or other micro-interactions if needed
        console.log("Syncly Dashboard Initialized");
    </script>
</body></html>

<!-- Quản lý tồn kho -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly Ops - Tồn kho</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=JetBrains+Mono:wght@400;500&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&amp;family=Inter:wght@100..900&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#003ab3",
                        "danger": "#DC2626",
                        "secondary": "#a33800",
                        "on-surface": "#191b24",
                        "outline": "#747686",
                        "on-primary-container": "#c7d1ff",
                        "secondary-fixed": "#ffdbce",
                        "on-tertiary-fixed": "#3a0b00",
                        "on-secondary-fixed-variant": "#802a00",
                        "on-tertiary-container": "#ffc6b5",
                        "primary-fixed-dim": "#b6c4ff",
                        "tertiary-fixed": "#ffdbd0",
                        "border-dark": "#30363D",
                        "primary": "#0037ab",
                        "on-tertiary-fixed-variant": "#842500",
                        "surface-container-lowest": "#ffffff",
                        "inverse-on-surface": "#f0f0fc",
                        "tertiary-container": "#a73100",
                        "outline-variant": "#c3c5d7",
                        "on-primary-fixed": "#001550",
                        "on-secondary": "#ffffff",
                        "surface-container-low": "#f3f2ff",
                        "error": "#ba1a1a",
                        "on-error-container": "#93000a",
                        "success": "#16A34A",
                        "secondary-fixed-dim": "#ffb59a",
                        "bg-dark-secondary": "#161B22",
                        "inverse-surface": "#2e3039",
                        "on-secondary-container": "#fffbff",
                        "on-error": "#ffffff",
                        "surface": "#faf8ff",
                        "surface-container-highest": "#e2e1ed",
                        "inverse-primary": "#b6c4ff",
                        "tertiary": "#7e2300",
                        "primary-container": "#0f4cdb",
                        "secondary-container": "#cd4800",
                        "surface-tint": "#1850df",
                        "surface-container": "#ededf9",
                        "bg-dark-primary": "#0D1117",
                        "error-container": "#ffdad6",
                        "on-secondary-fixed": "#370e00",
                        "background": "#faf8ff",
                        "tertiary-fixed-dim": "#ffb59e",
                        "on-tertiary": "#ffffff",
                        "on-primary": "#ffffff",
                        "surface-dim": "#d9d9e5",
                        "surface-bright": "#faf8ff",
                        "primary-fixed": "#dce1ff",
                        "on-surface-variant": "#434655",
                        "bg-dark-elevated": "#1C2128",
                        "warning": "#D97706",
                        "surface-variant": "#e2e1ed"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "container-padding": "24px",
                        "sidebar-width": "240px",
                        "base-unit": "4px",
                        "sidebar-collapsed": "56px",
                        "topbar-height": "56px"
                    },
                    "fontFamily": {
                        "headline-xl": ["DM Sans"],
                        "body-sm": ["Inter"],
                        "caption-xs": ["Inter"],
                        "label-sm": ["Inter"],
                        "headline-lg": ["DM Sans"],
                        "headline-3xl": ["DM Sans"],
                        "label-md": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "headline-2xl": ["DM Sans"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        body { font-family: 'Inter', sans-serif; }
        .sidebar-active { border-left: 3px solid #0037ab; background-color: #f3f2ff; color: #0037ab; font-weight: 600; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #c3c5d7; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #747686; }
    </style>
</head>
<body class="bg-background text-on-surface">
<!-- SideNavBar -->
<aside class="w-sidebar-width h-screen fixed left-0 top-0 bg-surface border-r border-outline-variant flex flex-col py-4 z-50">
<div class="px-6 mb-8">
<h1 class="font-headline-xl text-headline-xl font-bold text-on-surface">Syncly</h1>
<p class="font-caption-xs text-on-surface-variant uppercase tracking-wider">Enterprise Tier</p>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">dashboard</span> Dashboard
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">shopping_cart</span> Orders
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md sidebar-active transition-all" href="#">
<span class="material-symbols-outlined mr-3" style="font-variation-settings: 'FILL' 1;">inventory_2</span> Inventory
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">inventory</span> Products
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">local_shipping</span> Shipping
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">analytics</span> Reports
            </a>
<a class="flex items-center px-6 py-2.5 font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-all" href="#">
<span class="material-symbols-outlined mr-3">settings</span> Settings
            </a>
</nav>
<div class="px-4 mt-auto space-y-1 border-t border-outline-variant pt-4">
<button class="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-2.5 rounded-lg font-label-md hover:bg-primary-container transition-colors active:scale-[0.98]">
<span class="material-symbols-outlined text-[20px]">add</span> New Order
            </button>
<div class="mt-4">
<a class="flex items-center px-2 py-2 text-label-sm text-on-surface-variant hover:text-on-surface" href="#">
<span class="material-symbols-outlined mr-3">support_agent</span> Support
                </a>
<a class="flex items-center px-2 py-2 text-label-sm text-on-surface-variant hover:text-on-surface" href="#">
<span class="material-symbols-outlined mr-3">account_circle</span> Account
                </a>
</div>
</div>
</aside>
<!-- Main Content Area -->
<main class="ml-[240px] min-h-screen">
<!-- TopAppBar -->
<header class="h-topbar-height w-full bg-surface sticky top-0 z-40 border-b border-outline-variant flex items-center justify-between px-container-padding">
<div class="flex items-center gap-4">
<h2 class="font-headline-lg text-headline-lg font-bold text-primary">Tồn kho</h2>
</div>
<div class="flex items-center gap-2">
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">help</span>
</button>
<button class="p-2 hover:bg-surface-container-low rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">settings</span>
</button>
<div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant ml-2">
<img alt="User profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuRgDY96DcDe3kReV0SQRgX58J4J2weUOjpRvfHOz6UMmhe49dgkHGB3hWUafEJDIuVIDtvr5bH3Dv-bN7L-SaawXlSt4DypifXoSPW_l5538WzgQb9xYysc-OJfOqRPM29JJ7OvYpUG1AvMuhgHc4Qz2Y5KWFoPzVcpXa7NQy4mUezgM2IKyOdx-s0CK6CEc3YTtMnqGIXHLuQV-MOvXwXZGWkoebH7NbCgHKPn4uwpJDfYuR7V7YULDAlM3FNC2RuoTJS2pT5rI"/>
</div>
</div>
</header>
<div class="p-container-padding space-y-6 max-w-[1200px] mx-auto">
<!-- Summary Row -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
<div class="bg-white p-4 border border-outline-variant rounded-lg shadow-sm">
<p class="font-label-sm text-outline uppercase tracking-wider mb-1">Total SKU</p>
<h3 class="font-headline-2xl text-headline-2xl text-on-surface">248</h3>
<div class="mt-2 flex items-center text-success gap-1">
<span class="material-symbols-outlined text-[16px]">trending_up</span>
<span class="text-caption-xs font-medium">+12 from last week</span>
</div>
</div>
<div class="bg-white p-4 border border-outline-variant rounded-lg shadow-sm">
<p class="font-label-sm text-outline uppercase tracking-wider mb-1">Low Stock</p>
<div class="flex items-center justify-between">
<h3 class="font-headline-2xl text-headline-2xl text-warning">12</h3>
<span class="material-symbols-outlined text-warning bg-warning/10 p-2 rounded-lg">warning</span>
</div>
<p class="mt-2 text-caption-xs text-on-surface-variant">Threshold set at &lt; 10 units</p>
</div>
<div class="bg-white p-4 border border-outline-variant rounded-lg shadow-sm">
<p class="font-label-sm text-outline uppercase tracking-wider mb-1">Out of Stock</p>
<div class="flex items-center justify-between">
<h3 class="font-headline-2xl text-headline-2xl text-danger">3</h3>
<span class="material-symbols-outlined text-danger bg-danger/10 p-2 rounded-lg">inventory_2</span>
</div>
<p class="mt-2 text-caption-xs text-on-surface-variant">Action required immediately</p>
</div>
</div>
<!-- Toolbar -->
<div class="flex flex-wrap items-center justify-between gap-4 bg-surface-container-lowest p-4 border border-outline-variant rounded-lg">
<div class="flex items-center gap-3 flex-1 min-w-[300px]">
<div class="relative flex-1">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input class="w-full pl-10 pr-4 py-2 border border-outline-variant rounded focus:ring-2 focus:ring-primary/20 focus:border-primary text-body-sm outline-none transition-all" placeholder="Search SKU, Product name..." type="text"/>
</div>
<div class="relative">
<select class="appearance-none pl-4 pr-10 py-2 border border-outline-variant rounded bg-white text-body-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer min-w-[140px]">
<option>All Platforms</option>
<option>Shopee</option>
<option>TikTok Shop</option>
<option>Lazada</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
</div>
</div>
<div class="flex items-center gap-2">
<button class="flex items-center gap-2 px-4 py-2 border border-outline-variant hover:bg-surface-container-low rounded text-label-md transition-colors font-medium">
<span class="material-symbols-outlined text-[20px]">filter_list</span> Filters
                    </button>
<button class="flex items-center gap-2 px-4 py-2 bg-primary-container text-on-primary-container hover:opacity-90 rounded text-label-md transition-all active:scale-95 font-medium">
<span class="material-symbols-outlined text-[20px]">sync</span> Sync Inventory
                    </button>
</div>
</div>
<!-- Data Table -->
<div class="bg-white border border-outline-variant rounded-lg overflow-hidden shadow-sm">
<div class="overflow-x-auto">
<table class="w-full border-collapse text-left">
<thead>
<tr class="bg-surface-container-low border-b border-outline-variant">
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider w-12">
<input class="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/>
</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">Product</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">SKU</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">Total Stock</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">Shopee</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">TikTok</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider">Last Updated</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Row 1: Normal -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-4 py-3"><input class="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/></td>
<td class="px-4 py-3">
<div class="flex items-center gap-3">
<img class="w-10 h-10 object-cover rounded border border-outline-variant" data-alt="High-resolution professional product photography of a premium red athletic sneaker placed on a clean white surface with sharp geometric shadows. The lighting is crisp and modern, emphasizing the technical mesh textures and sleek silhouette. Minimalist and corporate aesthetic with soft blue ambient light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7_ZG61KIrLT7CAm9LTkmE739mwVgwSH5GlRQ8TJD7XT6y_cAholder45SmyWju68L4-3fDZaPfYfigs9QELF_NuONbx92IoMONaQGASC6bs0mPO8rc4BXmAVshkCT1aKnKnLOMno3rfRu9wcgdxKPot---DPrNyvB4eUs21qPn8cb_JawR_rNmvgSiN7dyG9Dea22SspUmuwPVjqpLosH-dam1lMAwOrqoZzd6ksnWeCabV6YArWPUM6kNA6Nhh9SDrsEwMlI9Fo"/>
<div>
<p class="text-body-sm font-medium text-on-surface">Premium Runner X1</p>
<p class="text-caption-xs text-outline">Category: Footwear</p>
</div>
</div>
</td>
<td class="px-4 py-3 font-code-sm text-code-sm text-primary">RUN-X1-RED-42</td>
<td class="px-4 py-3">
<div class="relative group/input">
<input class="w-20 px-2 py-1 text-body-sm border-transparent hover:border-outline-variant focus:border-primary focus:ring-0 rounded bg-transparent transition-all" type="number" value="124"/>
<span class="material-symbols-outlined text-[14px] absolute right-1 top-1/2 -translate-y-1/2 text-outline opacity-0 group-hover/input:opacity-100 pointer-events-none">edit</span>
</div>
</td>
<td class="px-4 py-3 text-body-sm">82</td>
<td class="px-4 py-3 text-body-sm">42</td>
<td class="px-4 py-3 text-caption-xs text-outline">2 mins ago</td>
<td class="px-4 py-3 text-right">
<button class="p-1 hover:bg-surface-container rounded text-outline hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">edit</span>
</button>
</td>
</tr>
<!-- Row 2: Low Stock -->
<tr class="hover:bg-surface-container-low transition-colors group bg-warning/5">
<td class="px-4 py-3"><input class="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/></td>
<td class="px-4 py-3">
<div class="flex items-center gap-3">
<img class="w-10 h-10 object-cover rounded border border-outline-variant" data-alt="Close-up studio shot of a minimalist white smartwatch with a clean silicone band, isolated on a light gray background. The lighting is even and technical, highlighting the smooth surfaces and precision engineering. Part of a high-density enterprise UI design with a focus on reliability and clarity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-Ptgy-636Re7a7pCVZJu8KHgKN4_kqA3fpO6nN77iLOtGfUR2ITSFLorypcYLUz47MkHb7BUfkmF1SKTRu4D_d_KEGC7ET7k_IlcswksAmwMTFc-JuC06kT4Ha0pgbqe8oKV-hey8YVHzdUP1P8Nw2FJdzkPuhffVYpyie-h23qQfI0wAbWQ_gsj_piJzOoamnNCYBOJJw9Y4ieVNShMfCLlqgDEl3tt1LQOgFAhKfSG-ecQ8LcF3eG64VTepST6wiISO6EM-cPc"/>
<div>
<p class="text-body-sm font-medium text-on-surface">Smart Watch Series 5</p>
<p class="text-caption-xs text-outline">Category: Electronics</p>
</div>
</div>
</td>
<td class="px-4 py-3 font-code-sm text-code-sm text-primary">SW-S5-WHT</td>
<td class="px-4 py-3">
<div class="flex items-center gap-2">
<input class="w-20 px-2 py-1 text-body-sm border-transparent hover:border-outline-variant focus:border-primary focus:ring-0 rounded bg-transparent transition-all font-bold text-warning" type="number" value="8"/>
<span class="material-symbols-outlined text-warning text-[18px]">warning</span>
</div>
</td>
<td class="px-4 py-3 text-body-sm">5</td>
<td class="px-4 py-3 text-body-sm">3</td>
<td class="px-4 py-3 text-caption-xs text-outline">15 mins ago</td>
<td class="px-4 py-3 text-right">
<button class="p-1 hover:bg-surface-container rounded text-outline hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">edit</span>
</button>
</td>
</tr>
<!-- Row 3: Out of Stock -->
<tr class="hover:bg-surface-container-low transition-colors group bg-danger/5">
<td class="px-4 py-3"><input class="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/></td>
<td class="px-4 py-3">
<div class="flex items-center gap-3">
<img class="w-10 h-10 object-cover rounded border border-outline-variant" data-alt="Overhead shot of high-end black over-ear headphones sitting on a dark technical mat. The image is styled with low-key lighting and subtle blue highlights to reflect an enterprise-level, high-density dashboard aesthetic. Modern, sharp, and emphasizing industrial design precision." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdtyPFp5DPgYp4T-NlkEdivY6omLI2OppBAdQztLE33ojeURn-mp8Mq72zs9mysV6HQxl0x7n31ytDCGQ1VCXZcoyu_nzTUfgV7f--RrB2RzvFWVfTJesC4agvm4lGjC3alcoXypRk-kUG9PBibgk77UabyTdCF9iabSoqMnOe7cE-_Bha8WQuEn6_rTpEqj8_O44si0pv97_EiF547IfKgqyNfst0zlwOEsAY5gJM8dfJN1ZNP2M0y9OtXN2Z634lOH52R5_XtrA"/>
<div>
<p class="text-body-sm font-medium text-on-surface">Wireless Headphones Z2</p>
<p class="text-caption-xs text-outline">Category: Audio</p>
</div>
</div>
</td>
<td class="px-4 py-3 font-code-sm text-code-sm text-primary">HP-Z2-BLK</td>
<td class="px-4 py-3">
<input class="w-20 px-2 py-1 text-body-sm border-transparent hover:border-outline-variant focus:border-primary focus:ring-0 rounded bg-transparent transition-all font-bold text-danger" type="number" value="0"/>
</td>
<td class="px-4 py-3 text-body-sm text-danger font-medium">0</td>
<td class="px-4 py-3 text-body-sm text-danger font-medium">0</td>
<td class="px-4 py-3 text-caption-xs text-outline">1 hour ago</td>
<td class="px-4 py-3 text-right">
<button class="p-1 hover:bg-surface-container rounded text-outline hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">edit</span>
</button>
</td>
</tr>
<!-- Row 4: Normal -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-4 py-3"><input class="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/></td>
<td class="px-4 py-3">
<div class="flex items-center gap-3">
<img class="w-10 h-10 object-cover rounded border border-outline-variant" data-alt="Studio photograph of a modern mechanical keyboard with RGB lighting glowing softly against a matte black surface. Professional product photography with a shallow depth of field, focused on the keycap textures. Technical, sleek, and optimized for a dark-themed enterprise user interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC04WcR9W0Ltioyh-M0UTv4bFJNDWeaBt_cU3NJPw_QeHRKPC026YYAzH0LY3TbUR1_6cpl9XCNjo-iGY_J3VpEevryLfih_vtn3_76AlHNpoJks1voHXo3v0Qs0lcVpZ-ZQN8zVwn-PBiIeDpmKUAWcPAHtxJWJ4frNR9p1hh6Ehu7kfQLLXJ6TKpqcXFLMxFBp-v69F_z2o8ekq0VbgJac933UTm2eD5M3oDcE4yq-iFsIkI4WTUcmWGKniJ1DToUQu-BCX1HXzY"/>
<div>
<p class="text-body-sm font-medium text-on-surface">Mechanical Keyboard K9</p>
<p class="text-caption-xs text-outline">Category: Peripherals</p>
</div>
</div>
</td>
<td class="px-4 py-3 font-code-sm text-code-sm text-primary">KB-K9-RGB</td>
<td class="px-4 py-3">
<div class="relative group/input">
<input class="w-20 px-2 py-1 text-body-sm border-transparent hover:border-outline-variant focus:border-primary focus:ring-0 rounded bg-transparent transition-all" type="number" value="45"/>
<span class="material-symbols-outlined text-[14px] absolute right-1 top-1/2 -translate-y-1/2 text-outline opacity-0 group-hover/input:opacity-100 pointer-events-none">edit</span>
</div>
</td>
<td class="px-4 py-3 text-body-sm">30</td>
<td class="px-4 py-3 text-body-sm">15</td>
<td class="px-4 py-3 text-caption-xs text-outline">3 hours ago</td>
<td class="px-4 py-3 text-right">
<button class="p-1 hover:bg-surface-container rounded text-outline hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">edit</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination Footer -->
<div class="px-4 py-3 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between">
<p class="text-caption-xs text-on-surface-variant">Showing 1-10 of 248 SKU</p>
<div class="flex items-center gap-1">
<button class="p-1 border border-outline-variant rounded hover:bg-surface-container disabled:opacity-50 transition-colors" disabled="">
<span class="material-symbols-outlined text-[18px]">chevron_left</span>
</button>
<button class="w-8 h-8 flex items-center justify-center text-caption-xs font-bold bg-primary text-on-primary rounded">1</button>
<button class="w-8 h-8 flex items-center justify-center text-caption-xs hover:bg-surface-container rounded transition-colors">2</button>
<button class="w-8 h-8 flex items-center justify-center text-caption-xs hover:bg-surface-container rounded transition-colors">3</button>
<span class="px-1 text-outline">...</span>
<button class="w-8 h-8 flex items-center justify-center text-caption-xs hover:bg-surface-container rounded transition-colors">25</button>
<button class="p-1 border border-outline-variant rounded hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined text-[18px]">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</main>
<script>
        // Micro-interaction for sync button
        document.querySelector('button:contains("Sync Inventory")')?.addEventListener('click', function() {
            const icon = this.querySelector('.material-symbols-outlined');
            icon.classList.add('animate-spin');
            this.disabled = true;
            this.textContent = 'Syncing...';

            setTimeout(() => {
                icon.classList.remove('animate-spin');
                this.disabled = false;
                this.innerHTML = '<span class="material-symbols-outlined text-[20px]">sync</span> Sync Inventory';
                alert('Inventory sync complete for Shopee and TikTok!');
            }, 2000);
        });

        // Simple helper for selecting by text (as tailwind-ish contains is not standard)
        function findByText(tag, text) {
            const tags = document.getElementsByTagName(tag);
            for (let i = 0; i < tags.length; i++) {
                if (tags[i].textContent.includes(text)) return tags[i];
            }
            return null;
        }
        
        const syncBtn = findByText('button', 'Sync Inventory');
        if (syncBtn) {
            syncBtn.addEventListener('click', function() {
                const icon = this.querySelector('.material-symbols-outlined');
                icon.style.transition = "transform 2s linear";
                icon.style.transform = "rotate(720deg)";
                this.classList.add('opacity-70');
                
                setTimeout(() => {
                    icon.style.transform = "rotate(0deg)";
                    this.classList.remove('opacity-70');
                }, 2000);
            });
        }
    </script>
</body></html>

<!-- Kết nối sàn -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Kết nối sàn | Syncly Ops</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=JetBrains+Mono:wght@400&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-primary-fixed-variant": "#003ab3",
                    "danger": "#DC2626",
                    "secondary": "#a33800",
                    "on-surface": "#191b24",
                    "outline": "#747686",
                    "on-primary-container": "#c7d1ff",
                    "secondary-fixed": "#ffdbce",
                    "on-tertiary-fixed": "#3a0b00",
                    "on-secondary-fixed-variant": "#802a00",
                    "on-tertiary-container": "#ffc6b5",
                    "primary-fixed-dim": "#b6c4ff",
                    "tertiary-fixed": "#ffdbd0",
                    "border-dark": "#30363D",
                    "primary": "#0037ab",
                    "on-tertiary-fixed-variant": "#842500",
                    "surface-container-lowest": "#ffffff",
                    "inverse-on-surface": "#f0f0fc",
                    "tertiary-container": "#a73100",
                    "outline-variant": "#c3c5d7",
                    "on-primary-fixed": "#001550",
                    "on-secondary": "#ffffff",
                    "surface-container-low": "#f3f2ff",
                    "error": "#ba1a1a",
                    "on-error-container": "#93000a",
                    "success": "#16A34A",
                    "secondary-fixed-dim": "#ffb59a",
                    "bg-dark-secondary": "#161B22",
                    "inverse-surface": "#2e3039",
                    "on-secondary-container": "#fffbff",
                    "on-error": "#ffffff",
                    "surface": "#faf8ff",
                    "surface-container-highest": "#e2e1ed",
                    "inverse-primary": "#b6c4ff",
                    "tertiary": "#7e2300",
                    "primary-container": "#0f4cdb",
                    "secondary-container": "#cd4800",
                    "surface-tint": "#1850df",
                    "surface-container": "#ededf9",
                    "bg-dark-primary": "#0D1117",
                    "error-container": "#ffdad6",
                    "on-secondary-fixed": "#370e00",
                    "background": "#faf8ff",
                    "tertiary-fixed-dim": "#ffb59e",
                    "on-tertiary": "#ffffff",
                    "on-primary": "#ffffff",
                    "surface-dim": "#d9d9e5",
                    "surface-bright": "#faf8ff",
                    "primary-fixed": "#dce1ff",
                    "on-surface-variant": "#434655",
                    "bg-dark-elevated": "#1C2128",
                    "warning": "#D97706",
                    "surface-container-high": "#e7e7f3",
                    "on-background": "#191b24",
                    "surface-variant": "#e2e1ed"
            },
            "borderRadius": {
                    "DEFAULT": "0.125rem",
                    "lg": "0.25rem",
                    "xl": "0.5rem",
                    "full": "0.75rem"
            },
            "spacing": {
                    "gutter": "16px",
                    "container-padding": "24px",
                    "sidebar-width": "240px",
                    "base-unit": "4px",
                    "sidebar-collapsed": "56px",
                    "topbar-height": "56px"
            },
            "fontFamily": {
                    "headline-xl": ["DM Sans"],
                    "body-sm": ["Inter"],
                    "caption-xs": ["Inter"],
                    "label-sm": ["Inter"],
                    "headline-lg": ["DM Sans"],
                    "headline-3xl": ["DM Sans"],
                    "label-md": ["Inter"],
                    "code-sm": ["JetBrains Mono"],
                    "headline-2xl": ["DM Sans"],
                    "body-base": ["Inter"]
            },
            "fontSize": {
                    "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                    "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                    "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                    "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                    "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                    "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                    "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                    "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                    "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .sidebar-active {
            border-left: 3px solid #0037ab;
            background-color: #f3f2ff;
            color: #0037ab;
        }
        ::-webkit-scrollbar {
            width: 6px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #c3c5d7;
            border-radius: 10px;
        }
        .status-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body-base">
<!-- TopNavBar -->
<header class="flex items-center justify-between px-container-padding w-full sticky top-0 z-50 h-topbar-height bg-surface border-b border-outline-variant">
<div class="flex items-center gap-4">
<h1 class="font-headline-lg text-headline-lg font-bold text-primary">Syncly</h1>
<div class="hidden md:flex bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant items-center gap-2 w-64">
<span class="material-symbols-outlined text-outline text-[20px]">search</span>
<input class="bg-transparent border-none focus:ring-0 p-0 text-body-sm w-full outline-none" placeholder="Tìm kiếm tính năng..." type="text"/>
</div>
</div>
<div class="flex items-center gap-3">
<button class="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-low transition-colors rounded-full">notifications</button>
<button class="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-low transition-colors rounded-full">help</button>
<button class="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-low transition-colors rounded-full">settings</button>
<div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border border-outline-variant ml-2">
<img alt="User profile" class="w-full h-full object-cover" data-alt="A professional high-resolution headshot of a smiling male executive with short dark hair, wearing a navy blue blazer and white shirt. The background is a soft, out-of-focus modern office interior with warm ambient lighting and subtle blue tones to match the Syncly corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyd4fqMYGyKTVtxnKE72pqqncdloM_do2xVIgYLwBLP6HlEiK6Bh2e-khNzG23aG26gkGFqE-ppaxFjWYwSAKQYzkAz9PknsjKYTMjQE-BxMexQTW4Cvie1pupe4klDhQiMaE_Vd2PTe_3tXS5el2cdw56tQEPAl-hRlSmPB7PCMGMksF7GERhqOSD6KpGOftXaASchfHhNRpqms-cAZu_IaK6IkxsWkohLMQ1pZ8iki6a97q2TVewRbeHcGdDOv9gfKACVrqYOyA"/>
</div>
</div>
</header>
<div class="flex min-h-[calc(100vh-56px)]">
<!-- SideNavBar -->
<aside class="w-sidebar-width border-r border-outline-variant bg-surface flex flex-col py-4 hidden md:flex shrink-0">
<div class="px-6 mb-8">
<div class="flex items-center gap-3 mb-1">
<div class="w-10 h-10 bg-primary-container rounded flex items-center justify-center text-white font-bold text-xl">S</div>
<div>
<div class="font-headline-lg text-headline-lg font-bold text-on-surface">Syncly Ops</div>
<div class="font-caption-xs text-caption-xs text-outline font-medium tracking-wider uppercase">Enterprise Tier</div>
</div>
</div>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">inventory_2</span>
<span class="font-label-md text-label-md">Inventory</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">inventory</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 sidebar-active transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">hub</span>
<span class="font-label-md text-label-md">Kết nối sàn</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">local_shipping</span>
<span class="font-label-md text-label-md">Shipping</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100 group" href="#">
<span class="material-symbols-outlined text-[22px]">analytics</span>
<span class="font-label-md text-label-md">Reports</span>
</a>
</nav>
<div class="px-4 py-4 mt-auto">
<button class="w-full bg-primary hover:bg-primary-container text-white py-2 rounded-lg font-label-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
<span class="material-symbols-outlined">add</span>
                    New Order
                </button>
</div>
<div class="border-t border-outline-variant pt-4">
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100" href="#">
<span class="material-symbols-outlined text-[22px]">support_agent</span>
<span class="font-label-md text-label-md">Support</span>
</a>
<a class="flex items-center gap-3 px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low transition-all duration-100" href="#">
<span class="material-symbols-outlined text-[22px]">account_circle</span>
<span class="font-label-md text-label-md">Account</span>
</a>
</div>
</aside>
<!-- Main Content -->
<main class="flex-1 bg-background overflow-y-auto px-container-padding py-8">
<div class="max-w-[1000px] mx-auto">
<div class="flex items-end justify-between mb-8">
<div>
<nav class="flex gap-2 text-caption-xs text-outline mb-2">
<span>Platform</span>
<span>/</span>
<span class="text-primary font-medium">Kết nối sàn</span>
</nav>
<h2 class="font-headline-2xl text-headline-2xl text-on-surface">Kết nối sàn</h2>
<p class="text-on-surface-variant mt-1">Quản lý và đồng bộ hóa dữ liệu từ các sàn thương mại điện tử của bạn.</p>
</div>
<button class="flex items-center gap-2 bg-white border border-outline-variant px-4 py-2 rounded-lg hover:bg-surface-container-low transition-all text-label-md font-medium shadow-sm">
<span class="material-symbols-outlined text-[18px]">sync</span>
                        Đồng bộ tất cả
                    </button>
</div>
<!-- Section: Connected Shops -->
<section class="mb-12">
<div class="flex items-center gap-3 mb-4">
<span class="material-symbols-outlined text-success">check_circle</span>
<h3 class="font-headline-lg text-headline-lg text-on-surface">Cửa hàng đã kết nối</h3>
<span class="bg-surface-container-highest px-2 py-0.5 rounded text-caption-xs font-bold text-on-surface-variant">2 TRẠNG THÁI</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<!-- Shopee Card -->
<div class="bg-white border border-outline-variant rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
<div class="flex justify-between items-start mb-6">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-[#EE4D2D] rounded-lg flex items-center justify-center">
<img alt="Shopee Logo" class="w-8 h-8 object-contain brightness-0 invert" data-alt="A clean, minimalist 3D rendering of the Shopee shopping bag logo in vibrant orange and white. The background is a soft studio gradient of light grays. Professional product photography style, high key lighting, crisp shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3JDb_UxlJrMcAhwpcIZybqNzW1AkOGUFsJYAfhfZHOJagakf-6uvW7lk4Ys0t2oThbAoGUtZoYxnihR_3MzjRFD3rL_MGDZM9styKODehxDpcOaoMG6CbmzPPk9YQCGXyuBG6c9K7ik24jKSQZ-jnoeAw3usKVsdXjsUlAvfW3Oa671JdMFqEb6HJ6LUw8JtUm27OReGnJK1xegHVUQT1O2qVsHIVP_wawcEvm_xtgO2wlrzVV5K7Ba_kf0gZ_QVHQYzrn12E7G0"/>
</div>
<div>
<h4 class="font-headline-lg text-headline-lg">Shopee Mall - HCM</h4>
<div class="flex items-center gap-2 mt-0.5">
<span class="w-2 h-2 rounded-full bg-success status-pulse"></span>
<span class="text-caption-xs font-medium text-success uppercase tracking-wider">Đang hoạt động</span>
</div>
</div>
</div>
<button class="material-symbols-outlined text-outline hover:text-on-surface p-1 rounded hover:bg-surface-container">more_vert</button>
</div>
<div class="grid grid-cols-2 gap-4 mb-6">
<div class="bg-surface-container-low p-3 rounded-lg border border-outline-variant/30">
<div class="text-caption-xs text-outline mb-1 font-medium">Sản phẩm</div>
<div class="font-code-sm text-on-surface font-bold">1,240 <span class="font-body-sm text-outline font-normal">SKUs</span></div>
</div>
<div class="bg-surface-container-low p-3 rounded-lg border border-outline-variant/30">
<div class="text-caption-xs text-outline mb-1 font-medium">Đơn hàng (Tháng)</div>
<div class="font-code-sm text-on-surface font-bold">458</div>
</div>
</div>
<div class="flex items-center justify-between pt-4 border-t border-outline-variant">
<div class="flex items-center gap-2 text-caption-xs text-outline">
<span class="material-symbols-outlined text-[16px]">schedule</span>
<span>Đồng bộ: 5 phút trước</span>
</div>
<div class="flex gap-2">
<button class="px-3 py-1.5 text-caption-xs font-bold text-danger hover:bg-error-container/20 rounded transition-colors">HỦY KẾT NỐI</button>
<button class="px-4 py-1.5 bg-primary text-white text-caption-xs font-bold rounded hover:bg-primary-container transition-all">ĐỒNG BỘ NGAY</button>
</div>
</div>
</div>
<!-- TikTok Shop Card -->
<div class="bg-white border border-outline-variant rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
<div class="flex justify-between items-start mb-6">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
<img alt="TikTok Logo" class="w-8 h-8 object-contain brightness-0 invert" data-alt="The TikTok logo rendered as a sleek, 3D neon-lit sculpture in a dark, tech-oriented studio setting. Cyberpunk aesthetic with cyan and magenta edge highlights. High contrast lighting, sharp focus on the logo's geometry." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6gF_ibtaDf_35ky8vb07n8iEKiHg1w7LPdRDY4mzEOx6UzxLvMegiOxyNCdDSQqwoPZ0SBJpNG7o4-7-0KBjwIRhLWZOI5zQWibZisZQSnzNN3ocPq9lq9jeVXabhVbkdi9TNmxO0KvP7gbLWNAZo9s1KWeU_YgVO_eKWkJX8lKIn8Uug8Dpv7-oVR2clAhSQDvD-DZs--wWoOAd-tgQEvvQoV-o2QD-2ZvRSwHfzKejk4HmZb_n0kCAx89B4EjVexFuxG4G-LDE"/>
</div>
<div>
<h4 class="font-headline-lg text-headline-lg">TikTok Store Official</h4>
<div class="flex items-center gap-2 mt-0.5">
<span class="w-2 h-2 rounded-full bg-success status-pulse"></span>
<span class="text-caption-xs font-medium text-success uppercase tracking-wider">Đang hoạt động</span>
</div>
</div>
</div>
<button class="material-symbols-outlined text-outline hover:text-on-surface p-1 rounded hover:bg-surface-container">more_vert</button>
</div>
<div class="grid grid-cols-2 gap-4 mb-6">
<div class="bg-surface-container-low p-3 rounded-lg border border-outline-variant/30">
<div class="text-caption-xs text-outline mb-1 font-medium">Sản phẩm</div>
<div class="font-code-sm text-on-surface font-bold">850 <span class="font-body-sm text-outline font-normal">SKUs</span></div>
</div>
<div class="bg-surface-container-low p-3 rounded-lg border border-outline-variant/30">
<div class="text-caption-xs text-outline mb-1 font-medium">Đơn hàng (Tháng)</div>
<div class="font-code-sm text-on-surface font-bold">1,120</div>
</div>
</div>
<div class="flex items-center justify-between pt-4 border-t border-outline-variant">
<div class="flex items-center gap-2 text-caption-xs text-outline">
<span class="material-symbols-outlined text-[16px]">schedule</span>
<span>Đồng bộ: 12 phút trước</span>
</div>
<div class="flex gap-2">
<button class="px-3 py-1.5 text-caption-xs font-bold text-danger hover:bg-error-container/20 rounded transition-colors">HỦY KẾT NỐI</button>
<button class="px-4 py-1.5 bg-primary text-white text-caption-xs font-bold rounded hover:bg-primary-container transition-all">ĐỒNG BỘ NGAY</button>
</div>
</div>
</div>
</div>
</section>
<!-- Section: Add New Shop -->
<section>
<div class="flex items-center justify-between mb-6">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-primary">add_circle</span>
<h3 class="font-headline-lg text-headline-lg text-on-surface">Thêm shop mới</h3>
</div>
<div class="flex items-center gap-2">
<span class="text-caption-xs text-outline font-medium">Lọc theo:</span>
<select class="bg-transparent border-none focus:ring-0 text-caption-xs font-bold text-primary p-0 pr-4">
<option>Tất cả sàn</option>
<option>Việt Nam</option>
<option>Global</option>
</select>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
<!-- Shopee Add -->
<div class="bg-white border border-outline-variant rounded-xl p-6 flex flex-col items-center text-center group cursor-pointer hover:border-primary hover:shadow-lg transition-all duration-300">
<div class="w-14 h-14 bg-[#EE4D2D]/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<img alt="Shopee Logo" class="w-8 h-8 object-contain" data-alt="Professional logo display of the Shopee ecommerce brand. Bright orange background, high-contrast white shopping bag icon. Crisp, sharp edges and professional commercial lighting, reflecting a corporate identity style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx7PHq2yfqkffXnmE3SM3nKopCQBdfGIaGGlQ-DjvLNo8P9JXnwM2_jbW59fbSCG4vVnsmpt1_GbO4uSVZNAZCYNAc9HPUEpHFnK20QNlspC4Hlgoobat1mygNccDp4TdAJN21vemtGbGaV1MXv12Hu1iFlpwkMW3zov4bLAuO6IspbnuhimK_uB0tuHBOj7XjW7qfWW1u_dMh02gbLRdZtpg2wMkqAwaRwuKfmi2PbJ25IVOvEnsiktZ9AeobYz39J1WK5oOBe7w"/>
</div>
<h4 class="font-label-md text-label-md font-bold mb-1">Shopee</h4>
<p class="text-caption-xs text-outline mb-4">Kết nối thêm gian hàng Shopee mới</p>
<button class="w-full py-2 bg-surface-container text-on-surface-variant group-hover:bg-primary group-hover:text-white rounded-lg font-caption-xs font-bold transition-colors">KẾT NỐI NGAY</button>
</div>
<!-- TikTok Add -->
<div class="bg-white border border-outline-variant rounded-xl p-6 flex flex-col items-center text-center group cursor-pointer hover:border-primary hover:shadow-lg transition-all duration-300">
<div class="w-14 h-14 bg-black/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<img alt="TikTok Logo" class="w-8 h-8 object-contain" data-alt="TikTok brand logo presented in a minimal, professional aesthetic. Clean white background with the iconic music note icon in black with cyan and red 3D shifts. Studio lighting, sharp focus, high-quality corporate design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMhbKpmEtBQ1r4HthZZh87u4ojxb0Mip_JDEAjX3WhfAWuTkMiXz4wzFHpPOjoJCxebipovPQCPrMN5inQqkvubJ4dusUXpOFppPohSYZIZrL5v0liQMq5raK8sP0y9cKLrRJbDypCc9qDIrUFvgLiCZR8_AJpqETyzRZjy-5f5pNWhueM_Z3xPsFhH8kgxK6bYr7M8Wyj2w0eystyZlXzOln5BqXqXbAKppNky_0x_WhERpiFw1Y2D20WP2pcnrsmlroJvQoplyg"/>
</div>
<h4 class="font-label-md text-label-md font-bold mb-1">TikTok Shop</h4>
<p class="text-caption-xs text-outline mb-4">Tăng trưởng đơn hàng qua nội dung</p>
<button class="w-full py-2 bg-surface-container text-on-surface-variant group-hover:bg-primary group-hover:text-white rounded-lg font-caption-xs font-bold transition-colors">KẾT NỐI NGAY</button>
</div>
<!-- Lazada Coming Soon -->
<div class="bg-surface-container-low border border-outline-variant border-dashed rounded-xl p-6 flex flex-col items-center text-center opacity-70">
<div class="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 grayscale">
<img alt="Lazada Logo" class="w-8 h-8 object-contain" data-alt="Minimalist abstract representation of a modern ecommerce heart-shaped logo in soft purple and blue gradients. The image is clean and corporate, suggesting a high-end tech platform. Soft shadows and a clean studio background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe0rwiAM8FNSGqy1eW1FC3u7Ygld7S6mlL0oCQZkDUR4iQ9daRz1HmjlklxP0J0S-eGONzO0SiopE3XugxWL62E7pN4iP80jSLOSLvdHNouZZx97mpXkaSsX2WLUhUL5jCw3rDx_n76RsARyG_BslmyBydktYl89sLRJ9MyIb1ZzWv8eGJFCA1CUA_DqFlwxeccAzSbEef5eem-nHxR3tLOWO7Rer1pSEED7Y4tziQZYAfdL7QVADH-RYZ9EbxDvrLvLmfpY7Kp_s"/>
</div>
<h4 class="font-label-md text-label-md font-bold mb-1">Lazada</h4>
<div class="bg-surface-container-highest px-2 py-0.5 rounded text-[10px] font-bold text-outline mb-4">SẮP RA MẮT</div>
<p class="text-caption-xs text-outline italic">Tính năng đang phát triển</p>
</div>
<!-- Tiki Coming Soon -->
<div class="bg-surface-container-low border border-outline-variant border-dashed rounded-xl p-6 flex flex-col items-center text-center opacity-70">
<div class="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 grayscale">
<span class="material-symbols-outlined text-outline text-[32px]">shopping_bag</span>
</div>
<h4 class="font-label-md text-label-md font-bold mb-1">Tiki</h4>
<div class="bg-surface-container-highest px-2 py-0.5 rounded text-[10px] font-bold text-outline mb-4">SẮP RA MẮT</div>
<p class="text-caption-xs text-outline italic">Tính năng đang phát triển</p>
</div>
</div>
</section>
<!-- Help Banner -->
<div class="mt-12 bg-primary-container/10 border border-primary-container/20 rounded-xl p-6 flex items-center justify-between">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
<span class="material-symbols-outlined">help_center</span>
</div>
<div>
<h5 class="font-label-md text-label-md font-bold text-primary">Bạn gặp khó khăn khi kết nối?</h5>
<p class="text-body-sm text-on-surface-variant">Xem hướng dẫn chi tiết cách tích hợp API cho từng sàn thương mại điện tử.</p>
</div>
</div>
<a class="text-primary font-bold text-label-md flex items-center gap-1 hover:underline" href="#">
                        Xem tài liệu
                        <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</main>
</div>
<!-- Mobile Bottom Nav -->
<div class="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-outline-variant flex items-center justify-around z-50">
<button class="flex flex-col items-center gap-1 text-outline">
<span class="material-symbols-outlined">dashboard</span>
<span class="text-[10px] font-medium uppercase">Home</span>
</button>
<button class="flex flex-col items-center gap-1 text-primary">
<span class="material-symbols-outlined">hub</span>
<span class="text-[10px] font-medium uppercase">KẾT NỐI</span>
</button>
<button class="flex flex-col items-center gap-1 text-outline">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="text-[10px] font-medium uppercase">Đơn hàng</span>
</button>
<button class="flex flex-col items-center gap-1 text-outline">
<span class="material-symbols-outlined">account_circle</span>
<span class="text-[10px] font-medium uppercase">Cá nhân</span>
</button>
</div>
<script>
        // Micro-interactions
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function(e) {
                if (this.innerText.includes('ĐỒNG BỘ NGAY')) {
                    const icon = this.closest('div').parentElement.querySelector('.material-symbols-outlined');
                    this.innerHTML = '<span class="material-symbols-outlined animate-spin text-[16px]">sync</span>';
                    setTimeout(() => {
                        this.innerText = 'ĐỒNG BỘ NGAY';
                    }, 2000);
                }
            });
        });
    </script>
</body></html>

<!-- Chi tiết đơn hàng (Drawer) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly Ops - Order Details</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=JetBrains+Mono:wght@400&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&amp;family=Inter:wght@100..900&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#370e00",
                        "secondary": "#a33800",
                        "warning": "#D97706",
                        "on-tertiary-container": "#ffc6b5",
                        "on-tertiary-fixed": "#3a0b00",
                        "primary-container": "#0f4cdb",
                        "on-secondary-container": "#fffbff",
                        "tertiary-fixed": "#ffdbd0",
                        "tertiary": "#7e2300",
                        "inverse-surface": "#2e3039",
                        "on-primary-fixed-variant": "#003ab3",
                        "inverse-primary": "#b6c4ff",
                        "on-error": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "on-primary-fixed": "#001550",
                        "surface-dim": "#d9d9e5",
                        "secondary-container": "#cd4800",
                        "on-tertiary-fixed-variant": "#842500",
                        "error": "#ba1a1a",
                        "surface-container-low": "#f3f2ff",
                        "secondary-fixed-dim": "#ffb59a",
                        "surface-container": "#ededf9",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#f0f0fc",
                        "surface": "#faf8ff",
                        "danger": "#DC2626",
                        "on-background": "#191b24",
                        "primary-fixed": "#dce1ff",
                        "surface-container-highest": "#e2e1ed",
                        "primary-fixed-dim": "#b6c4ff",
                        "primary": "#0037ab",
                        "on-secondary-fixed-variant": "#802a00",
                        "outline": "#747686",
                        "error-container": "#ffdad6",
                        "border-dark": "#30363D",
                        "bg-dark-secondary": "#161B22",
                        "bg-dark-elevated": "#1C2128",
                        "background": "#faf8ff",
                        "on-tertiary": "#ffffff",
                        "bg-dark-primary": "#0D1117",
                        "tertiary-container": "#a73100",
                        "success": "#16A34A",
                        "on-surface-variant": "#434655",
                        "on-secondary": "#ffffff",
                        "on-primary-container": "#c7d1ff",
                        "tertiary-fixed-dim": "#ffb59e",
                        "on-primary": "#ffffff",
                        "surface-container-high": "#e7e7f3",
                        "surface-variant": "#e2e1ed",
                        "secondary-fixed": "#ffdbce",
                        "outline-variant": "#c3c5d7",
                        "surface-container-lowest": "#ffffff",
                        "on-surface": "#191b24",
                        "surface-tint": "#1850df"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "sidebar-collapsed": "56px",
                        "container-padding": "24px",
                        "gutter": "16px",
                        "sidebar-width": "240px",
                        "topbar-height": "56px",
                        "base-unit": "4px"
                    },
                    "fontFamily": {
                        "body-base": ["Inter"],
                        "headline-lg": ["DM Sans"],
                        "headline-2xl": ["DM Sans"],
                        "code-sm": ["JetBrains Mono"],
                        "label-md": ["Inter"],
                        "headline-3xl": ["DM Sans"],
                        "label-sm": ["Inter"],
                        "headline-xl": ["DM Sans"],
                        "caption-xs": ["Inter"],
                        "body-sm": ["Inter"]
                    },
                    "fontSize": {
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

        .drawer-overlay {
            background-color: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(2px);
            transition: opacity 300ms ease;
        }
        
        .drawer-content {
            transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        .timeline-step::after {
            content: '';
            position: absolute;
            top: 10px;
            left: 50%;
            width: 100%;
            height: 2px;
            background-color: #e2e1ed;
            z-index: 0;
        }
        .timeline-step:last-child::after { display: none; }
        .timeline-step.active::after { background-color: #0037ab; }
    </style>
</head>
<body class="bg-background text-on-background font-body-base antialiased">
<!-- TopNavBar -->
<header class="bg-surface h-topbar-height w-full fixed top-0 z-50 border-b border-outline-variant flex items-center justify-between px-container-padding">
<div class="flex items-center gap-4">
<span class="font-headline-lg text-headline-lg font-bold text-primary">Syncly Ops</span>
<div class="hidden md:flex h-8 w-[1px] bg-outline-variant mx-2"></div>
<div class="hidden md:flex items-center gap-6">
<span class="text-on-surface-variant font-label-md cursor-pointer hover:text-primary transition-colors">Shipments</span>
<span class="text-primary font-bold font-label-md cursor-pointer">Orders</span>
<span class="text-on-surface-variant font-label-md cursor-pointer hover:text-primary transition-colors">Analytics</span>
</div>
</div>
<div class="flex items-center gap-4">
<div class="relative flex items-center bg-surface-container rounded px-3 py-1.5 w-64 border border-outline-variant">
<span class="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
<input class="bg-transparent border-none focus:ring-0 text-body-sm w-full ml-2 placeholder:text-on-surface-variant" placeholder="Search orders..." type="text"/>
</div>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
<div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
<img alt="User Profile" data-alt="A professional headshot of a clean-cut businessman in a modern office setting. The lighting is bright and even, reflecting a corporate modern aesthetic. He wears a dark navy suit and has a neutral, reliable expression. The background is slightly blurred with soft grey and blue tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGMS7AgTQ6ZdS3wyOqUHNlz6cK-M1IEj4rExfZUm_gMiO-6M5JGAULbWP2X3IPgs0xaguA0Q7P-xl7VENlhAPihI8fEaxb4ovVAJsYYEopRq4CEHcanG2VsIshFPClQEVp5a4djiR-SQNxVhXvkk7l_xTnqmO3F1v50XHiwkpHEkeqRChnSr6xaQCCufWSV_p4moP_Bsj67tdxvWqHxLNqgWtkOvcS89yyh4ZfFzFvArLdczh3e1z14iP5Rt9dem-MxymodE6DAxE"/>
</div>
</div>
</header>
<!-- SideNavBar -->
<aside class="w-sidebar-width fixed left-0 top-topbar-height bottom-0 z-40 bg-surface-container-low border-r border-outline-variant flex flex-col py-4">
<nav class="flex-1 flex flex-col gap-1 px-2">
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-all cursor-pointer rounded">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-md">Dashboard</span>
</div>
<div class="flex items-center gap-3 px-3 py-2 text-primary font-semibold bg-primary-container/10 border-l-4 border-primary transition-all cursor-pointer">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="font-label-md">Orders</span>
</div>
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-all cursor-pointer rounded">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md">Inventory</span>
</div>
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-all cursor-pointer rounded">
<span class="material-symbols-outlined">inventory</span>
<span class="font-label-md">Products</span>
</div>
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-all cursor-pointer rounded">
<span class="material-symbols-outlined">local_shipping</span>
<span class="font-label-md">Shipping</span>
</div>
<div class="mt-auto pt-4 border-t border-outline-variant">
<div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-all cursor-pointer rounded">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md">Settings</span>
</div>
</div>
</nav>
</aside>
<!-- Main Content Background (Simulated Orders List) -->
<main class="ml-sidebar-width mt-topbar-height p-container-padding">
<div class="max-w-[1200px] mx-auto">
<div class="flex justify-between items-end mb-8">
<div>
<h1 class="font-headline-2xl text-headline-2xl text-on-surface mb-2">Order Management</h1>
<p class="text-on-surface-variant text-body-base">Manage and fulfill your cross-platform enterprise orders.</p>
</div>
<div class="flex gap-3">
<button class="px-4 py-2 bg-surface-container-high border border-outline-variant text-on-surface font-label-md rounded flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined text-[20px]">filter_list</span> Filter
                    </button>
<button class="px-4 py-2 bg-primary text-on-primary font-label-md rounded flex items-center gap-2 hover:bg-primary-container transition-colors shadow-sm">
<span class="material-symbols-outlined text-[20px]">add</span> Manual Order
                    </button>
</div>
</div>
<!-- Bento-style Stats Grid -->
<div class="grid grid-cols-4 gap-gutter mb-8">
<div class="bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
<span class="text-caption-xs font-bold text-outline uppercase tracking-wider">Pending Orders</span>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-headline-2xl font-headline-2xl text-on-surface">124</span>
<span class="text-success text-caption-xs font-bold font-code-sm">+12%</span>
</div>
</div>
<div class="bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
<span class="text-caption-xs font-bold text-outline uppercase tracking-wider">Failed Shipments</span>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-headline-2xl font-headline-2xl text-danger">3</span>
<span class="text-danger text-caption-xs font-bold font-code-sm">-5%</span>
</div>
</div>
<div class="bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
<span class="text-caption-xs font-bold text-outline uppercase tracking-wider">Avg. Fulfillment</span>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-headline-2xl font-headline-2xl text-on-surface">4.2h</span>
<span class="text-success text-caption-xs font-bold font-code-sm">-0.8h</span>
</div>
</div>
<div class="bg-surface border border-outline-variant p-4 rounded-lg shadow-sm">
<span class="text-caption-xs font-bold text-outline uppercase tracking-wider">Revenue (24h)</span>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-headline-2xl font-headline-2xl text-on-surface">₫42.5M</span>
<span class="text-success text-caption-xs font-bold font-code-sm">+2.4%</span>
</div>
</div>
</div>
<!-- Orders Table -->
<div class="bg-surface border border-outline-variant rounded-lg shadow-sm overflow-hidden">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low border-b border-outline-variant">
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Order ID</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Platform</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Customer</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Total</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Status</th>
<th class="px-4 py-3 text-caption-xs font-bold text-outline uppercase">Date</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<tr class="hover:bg-surface-container cursor-pointer transition-colors" onclick="toggleDrawer(true)">
<td class="px-4 py-3 font-code-sm text-primary">#SH-20240607-001234</td>
<td class="px-4 py-3">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary text-[20px]">shopping_bag</span> Shopee
                                </div>
</td>
<td class="px-4 py-3 text-body-sm">Nguyễn Minh Tuấn</td>
<td class="px-4 py-3 text-body-sm font-bold">₫1,245,000</td>
<td class="px-4 py-3">
<span class="px-2 py-0.5 rounded-full bg-primary-container/10 text-primary text-caption-xs font-bold uppercase">Processing</span>
</td>
<td class="px-4 py-3 text-caption-xs text-on-surface-variant">2024-06-07 14:30</td>
</tr>
<!-- More rows... -->
</tbody>
</table>
</div>
</div>
</main>
<!-- Order Detail Drawer Overlay -->
<div class="fixed inset-0 z-[60] drawer-overlay opacity-0 pointer-events-none" id="drawer-overlay" onclick="toggleDrawer(false)"></div>
<!-- Order Detail Drawer Content -->
<div class="fixed top-0 right-0 h-full w-[480px] bg-surface z-[70] shadow-lg translate-x-full drawer-content flex flex-col border-l border-outline-variant" id="order-drawer">
<!-- Header -->
<div class="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
<div class="flex items-center gap-3">
<button class="p-1 hover:bg-surface-container rounded-full transition-colors" onclick="toggleDrawer(false)">
<span class="material-symbols-outlined text-on-surface-variant">close</span>
</button>
<div>
<div class="flex items-center gap-2">
<h2 class="font-headline-lg text-headline-lg text-on-surface">#SH-20240607-001234</h2>
<span class="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase">Shopee VN</span>
</div>
<p class="text-caption-xs text-on-surface-variant">Order placed on June 07, 2024 at 14:30 (ICT)</p>
</div>
</div>
<button class="p-2 hover:bg-surface-container rounded-full">
<span class="material-symbols-outlined text-on-surface-variant">more_vert</span>
</button>
</div>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto scrollbar-hide px-6 py-6 space-y-8">
<!-- Status Timeline -->
<section>
<div class="flex justify-between items-center relative mb-2">
<div class="timeline-step active flex flex-col items-center flex-1 relative z-10">
<div class="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-on-primary text-[10px]">
<span class="material-symbols-outlined text-[14px]">check</span>
</div>
<span class="text-caption-xs mt-2 font-bold text-primary">Placed</span>
</div>
<div class="timeline-step active flex flex-col items-center flex-1 relative z-10">
<div class="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-on-primary text-[10px]">
<span class="material-symbols-outlined text-[14px]">check</span>
</div>
<span class="text-caption-xs mt-2 font-bold text-primary">Confirmed</span>
</div>
<div class="timeline-step flex flex-col items-center flex-1 relative z-10">
<div class="w-5 h-5 rounded-full bg-surface-container-highest border-2 border-outline-variant flex items-center justify-center text-on-surface-variant text-[10px]">
<div class="w-2 h-2 rounded-full bg-outline"></div>
</div>
<span class="text-caption-xs mt-2 font-medium text-on-surface-variant">Shipping</span>
</div>
<div class="timeline-step flex flex-col items-center flex-1 relative z-10">
<div class="w-5 h-5 rounded-full bg-surface-container-highest border-2 border-outline-variant flex items-center justify-center text-on-surface-variant text-[10px]">
<div class="w-2 h-2 rounded-full bg-outline"></div>
</div>
<span class="text-caption-xs mt-2 font-medium text-on-surface-variant">Delivered</span>
</div>
</div>
</section>
<!-- Customer Info -->
<section class="space-y-3">
<h3 class="text-caption-xs font-bold text-outline uppercase tracking-wider border-b border-outline-variant pb-1">Customer Information</h3>
<div class="grid grid-cols-2 gap-4">
<div>
<label class="text-[11px] text-on-surface-variant">Customer Name</label>
<p class="text-body-sm font-medium">Nguyễn Minh Tuấn</p>
</div>
<div>
<label class="text-[11px] text-on-surface-variant">Phone Number</label>
<p class="text-body-sm font-medium">+84 912 345 678</p>
</div>
<div class="col-span-2">
<label class="text-[11px] text-on-surface-variant">Shipping Address</label>
<p class="text-body-sm font-medium">123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh, 700000, Vietnam</p>
</div>
</div>
</section>
<!-- Order Items -->
<section class="space-y-3">
<div class="flex justify-between items-center border-b border-outline-variant pb-1">
<h3 class="text-caption-xs font-bold text-outline uppercase tracking-wider">Order Items (2)</h3>
<span class="text-caption-xs text-primary font-bold cursor-pointer hover:underline">Edit Items</span>
</div>
<div class="space-y-4">
<!-- Item 1 -->
<div class="flex gap-4">
<div class="w-14 h-14 bg-surface-container-high rounded border border-outline-variant overflow-hidden flex-shrink-0">
<img alt="Product 1" data-alt="A studio photograph of a premium Nike running shoe in bright crimson red. The lighting is crisp and technical, showcasing the textures of the fabric and the sleek sole design. The background is a minimalist light grey, emphasizing the product's high-performance and modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1CLywM0EAIpol1tNWvyvPy3PQPZj56WNXXqQWGAriSasJs3BjGzop9l51IvLnxxdKYsCAj_yRGS-9hWGS13CcxUtQgPuij3BQHeV1vomjEQjGWXhxgiVe310bOr0OiZD8RtLzMs-7RMj3lMQcIZyBvLCBJTGRpe3M0Hwwyf20RLSfQzP3wVxzIYSJ02WC3y9KenRggVsiNu1ley7c6kXv8XMQv7qMYdo0iLd0KM-haVeaUcxMp1x_3votKjekwAvTrV6x0xXSOoE"/>
</div>
<div class="flex-1 min-w-0">
<div class="flex justify-between">
<h4 class="text-body-sm font-medium truncate">Nike Air Zoom Pegasus 40</h4>
<span class="text-body-sm font-bold">₫945,000</span>
</div>
<p class="text-caption-xs text-on-surface-variant">Size: 42 | Color: Crimson Red</p>
<p class="text-caption-xs text-on-surface-variant mt-1">Qty: 1</p>
</div>
</div>
<!-- Item 2 -->
<div class="flex gap-4">
<div class="w-14 h-14 bg-surface-container-high rounded border border-outline-variant overflow-hidden flex-shrink-0">
<img alt="Product 2" data-alt="A clean, high-density product shot of a minimalist white smartwatch with a silicone band. The lighting is bright and technical with soft ambient shadows, highlighting the smooth surfaces and the digital watch face. The overall mood is precise and reliable, fitting an enterprise product inventory theme." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCE2mZtiPLEEViSu4ZJnqnO-HGNWCGGSCLV9Fw6BLCkj482-zzzGhhDHDj7P53l6OnjrVyWE8zw3JGpvj3WJWc13U05-He8EUP24qmw9Lk9S_CdyorcDEmdSkkrTZ8Frc1uIhoOuSVqjwztDTfJ4QVBtGE1yruepJ6NhgJcZLEzkl0hXfuk_voQur6TnW4ShfN8peitc1XiAqBTWPefq8cPB270AjKBY5xXpSdgMm0CM2MADX72UODe2q4ihKnonilCM485DIE878"/>
</div>
<div class="flex-1 min-w-0">
<div class="flex justify-between">
<h4 class="text-body-sm font-medium truncate">Syncly Pro Sport Band</h4>
<span class="text-body-sm font-bold">₫300,000</span>
</div>
<p class="text-caption-xs text-on-surface-variant">Color: Alpine White</p>
<p class="text-caption-xs text-on-surface-variant mt-1">Qty: 1</p>
</div>
</div>
</div>
<!-- Totals -->
<div class="bg-surface-container-lowest p-3 rounded border border-outline-variant space-y-2 mt-4">
<div class="flex justify-between text-caption-xs">
<span class="text-on-surface-variant">Subtotal</span>
<span class="font-medium">₫1,245,000</span>
</div>
<div class="flex justify-between text-caption-xs">
<span class="text-on-surface-variant">Shipping (GHN)</span>
<span class="font-medium">₫35,000</span>
</div>
<div class="flex justify-between text-caption-xs">
<span class="text-on-surface-variant">Voucher Applied</span>
<span class="font-medium text-danger">-₫35,000</span>
</div>
<div class="flex justify-between pt-2 border-t border-outline-variant">
<span class="text-body-sm font-bold">Total Order Amount</span>
<span class="text-body-sm font-bold text-primary">₫1,245,000</span>
</div>
</div>
</section>
<!-- Shipping Details -->
<section class="space-y-3">
<h3 class="text-caption-xs font-bold text-outline uppercase tracking-wider border-b border-outline-variant pb-1">Shipping Details</h3>
<div class="p-3 bg-surface-container rounded border border-outline-variant flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-white rounded border border-outline-variant flex items-center justify-center">
<span class="font-bold text-orange-600 text-[10px]">GHN</span>
</div>
<div>
<p class="text-body-sm font-bold">Giao Hàng Nhanh (GHN)</p>
<p class="text-caption-xs text-on-surface-variant">Tracking: <span class="font-code-sm">Awaiting Generation</span></p>
</div>
</div>
<button class="text-primary text-caption-xs font-bold hover:underline">Change Carrier</button>
</div>
</section>
<!-- Internal Notes -->
<section class="space-y-3">
<h3 class="text-caption-xs font-bold text-outline uppercase tracking-wider border-b border-outline-variant pb-1">Internal Notes</h3>
<textarea class="w-full bg-surface-container border border-outline-variant rounded p-3 text-body-sm focus:ring-1 focus:ring-primary placeholder:text-on-surface-variant" placeholder="Add a private note for the team..." rows="3"></textarea>
<div class="flex justify-end">
<button class="px-3 py-1.5 text-on-surface-variant text-caption-xs font-bold hover:bg-surface-container-highest rounded transition-colors">Save Note</button>
</div>
</section>
</div>
<!-- Footer Actions -->
<div class="p-6 border-t border-outline-variant bg-surface flex gap-3">
<button class="flex-1 py-2.5 bg-surface-container-high border border-outline-variant text-on-surface font-label-md rounded hover:bg-surface-container-highest transition-colors">
                Cancel Order
            </button>
<button class="flex-[2] py-2.5 bg-primary text-on-primary font-label-md rounded shadow-sm hover:bg-primary-container transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[20px]">local_shipping</span>
                Create Shipment
            </button>
</div>
</div>
<script>
        function toggleDrawer(open) {
            const drawer = document.getElementById('order-drawer');
            const overlay = document.getElementById('drawer-overlay');

            if (open) {
                drawer.classList.remove('translate-x-full');
                overlay.classList.remove('opacity-0', 'pointer-events-none');
                document.body.style.overflow = 'hidden';
            } else {
                drawer.classList.add('translate-x-full');
                overlay.classList.add('opacity-0', 'pointer-events-none');
                document.body.style.overflow = '';
            }
        }

        // Initialize state
        window.onload = () => {
            // Optional: logic to handle hash or query params to open drawer
        }
    </script>
</body></html>

<!-- Báo cáo vận hành -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly Ops - Reports</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-secondary-fixed": "#370e00",
                      "secondary": "#a33800",
                      "warning": "#D97706",
                      "on-tertiary-container": "#ffc6b5",
                      "on-tertiary-fixed": "#3a0b00",
                      "primary-container": "#0f4cdb",
                      "on-secondary-container": "#fffbff",
                      "tertiary-fixed": "#ffdbd0",
                      "tertiary": "#7e2300",
                      "inverse-surface": "#2e3039",
                      "on-primary-fixed-variant": "#003ab3",
                      "inverse-primary": "#b6c4ff",
                      "on-error": "#ffffff",
                      "surface-bright": "#faf8ff",
                      "on-primary-fixed": "#001550",
                      "surface-dim": "#d9d9e5",
                      "secondary-container": "#cd4800",
                      "on-tertiary-fixed-variant": "#842500",
                      "error": "#ba1a1a",
                      "surface-container-low": "#f3f2ff",
                      "secondary-fixed-dim": "#ffb59a",
                      "surface-container": "#ededf9",
                      "on-error-container": "#93000a",
                      "inverse-on-surface": "#f0f0fc",
                      "surface": "#faf8ff",
                      "danger": "#DC2626",
                      "on-background": "#191b24",
                      "primary-fixed": "#dce1ff",
                      "surface-container-highest": "#e2e1ed",
                      "primary-fixed-dim": "#b6c4ff",
                      "primary": "#0037ab",
                      "on-secondary-fixed-variant": "#802a00",
                      "outline": "#747686",
                      "error-container": "#ffdad6",
                      "border-dark": "#30363D",
                      "bg-dark-secondary": "#161B22",
                      "bg-dark-elevated": "#1C2128",
                      "background": "#faf8ff",
                      "on-tertiary": "#ffffff",
                      "bg-dark-primary": "#0D1117",
                      "tertiary-container": "#a73100",
                      "success": "#16A34A",
                      "on-surface-variant": "#434655",
                      "on-secondary": "#ffffff",
                      "on-primary-container": "#c7d1ff",
                      "tertiary-fixed-dim": "#ffb59e",
                      "on-primary": "#ffffff",
                      "surface-container-high": "#e7e7f3",
                      "surface-variant": "#e2e1ed",
                      "secondary-fixed": "#ffdbce",
                      "outline-variant": "#c3c5d7",
                      "surface-container-lowest": "#ffffff",
                      "on-surface": "#191b24",
                      "surface-tint": "#1850df"
              },
              "borderRadius": {
                      "DEFAULT": "0.125rem",
                      "lg": "0.25rem",
                      "xl": "0.5rem",
                      "full": "0.75rem"
              },
              "spacing": {
                      "sidebar-collapsed": "56px",
                      "container-padding": "24px",
                      "gutter": "16px",
                      "sidebar-width": "240px",
                      "topbar-height": "56px",
                      "base-unit": "4px"
              },
              "fontFamily": {
                      "body-base": ["Inter"],
                      "headline-lg": ["DM Sans"],
                      "headline-2xl": ["DM Sans"],
                      "code-sm": ["JetBrains Mono"],
                      "label-md": ["Inter"],
                      "headline-3xl": ["DM Sans"],
                      "label-sm": ["Inter"],
                      "headline-xl": ["DM Sans"],
                      "caption-xs": ["Inter"],
                      "body-sm": ["Inter"]
              },
              "fontSize": {
                      "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                      "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                      "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                      "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                      "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                      "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                      "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                      "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                      "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}]
              }
            },
          },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .sidebar-active {
            border-left: 3px solid #0037ab;
            background: rgba(15, 76, 219, 0.05);
            color: #0037ab;
            font-weight: 600;
        }
        .bento-grid {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            gap: 16px;
        }
        .chart-container {
            position: relative;
            background: #ffffff;
            border: 1px solid #c3c5d7;
            padding: 24px;
        }
        /* Custom scrollbar for enterprise density */
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
            background: #c3c5d7;
            border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #747686;
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body-base">
<!-- TopNavBar -->
<header class="h-topbar-height w-full fixed top-0 z-50 bg-surface flex items-center justify-between px-container-padding border-b border-outline-variant">
<div class="flex items-center gap-6">
<span class="font-headline-lg text-headline-lg font-bold text-primary">Syncly Ops</span>
<div class="hidden md:flex items-center bg-surface-container rounded-lg px-3 py-1.5 w-64 border border-outline-variant">
<span class="material-symbols-outlined text-on-surface-variant text-[18px]">search</span>
<input class="bg-transparent border-none focus:ring-0 text-body-sm w-full ml-2" placeholder="Search analytics..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant">apps</span>
</button>
<div class="h-8 w-8 rounded-full overflow-hidden border border-outline-variant cursor-pointer active:opacity-80">
<img alt="User profile" class="w-full h-full object-cover" data-alt="A professional headshot of a female executive in a minimalist studio setting, wearing a sharp navy blue blazer. The lighting is soft and directional, emphasizing clarity and confidence. The overall aesthetic is clean, corporate modern, with high-key neutral background tones and a focus on technical leadership." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBotZsb9cIb7khYcNQIkussewCYFOai5NN_LGPtR50rzZPeb5vfXnJsUKZhMtOjJsFaHxvYzK64aLyn5T2NZZZRyzTzvmtkr0HKZgmIKCozKPNDnWwQ5htfrbnFR-EYePIdZHcs_SA8ZV9odwe9DQQszTJAWUTtNVN5p2EfY0Y1abeBaetSlvQtmU7G5qoxy-j_rI_KniZ8YE8zc_QH0BOq-NOnLHs6P0YA6Xmy86FRnl3gs5tFpKnhxVigAvEWk9Kntojd2JjVVPk"/>
</div>
</div>
</header>
<!-- SideNavBar -->
<aside class="w-sidebar-width fixed left-0 top-topbar-height bottom-0 z-40 bg-surface-container-low border-r border-outline-variant hidden md:flex flex-col py-4">
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md text-label-md">Inventory</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">inventory</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">local_shipping</span>
<span class="font-label-md text-label-md">Shipping</span>
</a>
<a class="sidebar-active flex items-center gap-3 px-4 py-3 transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">bar_chart</span>
<span class="font-label-md text-label-md">Reports</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">account_tree</span>
<span class="font-label-md text-label-md">Platform Connection</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-highest transition-all duration-100 group" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div class="px-4 py-6 border-t border-outline-variant">
<div class="flex items-center gap-3">
<div class="w-8 h-8 bg-primary rounded flex items-center justify-center">
<span class="material-symbols-outlined text-white text-sm">bolt</span>
</div>
<div>
<p class="font-label-sm text-on-surface font-bold">Syncly Ops</p>
<p class="text-[10px] uppercase tracking-wider text-on-surface-variant">Enterprise Tier</p>
</div>
</div>
</div>
</aside>
<!-- Main Content -->
<main class="md:ml-sidebar-width mt-topbar-height p-container-padding max-w-[1440px] mx-auto min-h-screen">
<!-- Filter Bar -->
<section class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
<div>
<h1 class="font-headline-2xl text-headline-2xl text-on-surface">Reports &amp; Analytics</h1>
<p class="font-body-sm text-on-surface-variant">Comprehensive performance overview across all integrated channels.</p>
</div>
<div class="flex flex-wrap items-center gap-3">
<div class="relative">
<select class="appearance-none bg-surface border border-outline-variant rounded-lg px-4 py-2 pr-10 font-label-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary-container outline-none transition-all">
<option>All platforms</option>
<option>Shopee</option>
<option>TikTok Shop</option>
<option>Lazada</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
</div>
<div class="relative">
<button class="bg-surface border border-outline-variant rounded-lg px-4 py-2 flex items-center gap-2 font-label-sm text-on-surface hover:bg-surface-container-low transition-colors">
<span class="material-symbols-outlined text-[18px]">calendar_today</span>
<span>Oct 1, 2023 - Oct 31, 2023</span>
</button>
</div>
<button class="bg-primary text-white rounded-lg px-4 py-2 flex items-center gap-2 font-label-sm hover:bg-primary-container transition-colors shadow-sm">
<span class="material-symbols-outlined text-[18px]">file_download</span>
<span>Export</span>
</button>
</div>
</section>
<!-- Row 1: Metric Cards -->
<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
<!-- Metric 1 -->
<div class="bg-surface border border-outline-variant p-5 rounded-lg shadow-sm">
<div class="flex justify-between items-start mb-2">
<span class="text-caption-xs uppercase font-bold text-on-surface-variant tracking-wider">Total Orders</span>
<span class="material-symbols-outlined text-primary">shopping_bag</span>
</div>
<div class="font-headline-2xl text-headline-2xl text-on-surface mb-1">12,482</div>
<div class="flex items-center gap-2">
<span class="flex items-center text-success font-bold text-[11px] bg-success/10 px-1.5 py-0.5 rounded">
<span class="material-symbols-outlined text-[14px]">trending_up</span> 14.2%
                    </span>
<span class="text-caption-xs text-on-surface-variant">vs last month</span>
</div>
</div>
<!-- Metric 2 -->
<div class="bg-surface border border-outline-variant p-5 rounded-lg shadow-sm">
<div class="flex justify-between items-start mb-2">
<span class="text-caption-xs uppercase font-bold text-on-surface-variant tracking-wider">Total Revenue</span>
<span class="material-symbols-outlined text-primary">payments</span>
</div>
<div class="font-headline-2xl text-headline-2xl text-on-surface mb-1">$482,910</div>
<div class="flex items-center gap-2">
<span class="flex items-center text-success font-bold text-[11px] bg-success/10 px-1.5 py-0.5 rounded">
<span class="material-symbols-outlined text-[14px]">trending_up</span> 8.1%
                    </span>
<span class="text-caption-xs text-on-surface-variant">vs last month</span>
</div>
</div>
<!-- Metric 3 -->
<div class="bg-surface border border-outline-variant p-5 rounded-lg shadow-sm">
<div class="flex justify-between items-start mb-2">
<span class="text-caption-xs uppercase font-bold text-on-surface-variant tracking-wider">Returns</span>
<span class="material-symbols-outlined text-danger">assignment_return</span>
</div>
<div class="font-headline-2xl text-headline-2xl text-on-surface mb-1">2.4%</div>
<div class="flex items-center gap-2">
<span class="flex items-center text-danger font-bold text-[11px] bg-danger/10 px-1.5 py-0.5 rounded">
<span class="material-symbols-outlined text-[14px]">trending_down</span> 0.5%
                    </span>
<span class="text-caption-xs text-on-surface-variant">Improvement</span>
</div>
</div>
<!-- Metric 4 -->
<div class="bg-surface border border-outline-variant p-5 rounded-lg shadow-sm">
<div class="flex justify-between items-start mb-2">
<span class="text-caption-xs uppercase font-bold text-on-surface-variant tracking-wider">AOV (Avg. Order Value)</span>
<span class="material-symbols-outlined text-primary">analytics</span>
</div>
<div class="font-headline-2xl text-headline-2xl text-on-surface mb-1">$38.69</div>
<div class="flex items-center gap-2">
<span class="flex items-center text-success font-bold text-[11px] bg-success/10 px-1.5 py-0.5 rounded">
<span class="material-symbols-outlined text-[14px]">trending_up</span> 1.2%
                    </span>
<span class="text-caption-xs text-on-surface-variant">vs last month</span>
</div>
</div>
</section>
<!-- Row 2: Daily Revenue Bar Chart -->
<section class="mb-6">
<div class="chart-container rounded-lg">
<div class="flex justify-between items-center mb-6">
<div>
<h3 class="font-headline-lg text-headline-lg text-on-surface">Daily Revenue Comparison</h3>
<p class="font-body-sm text-on-surface-variant">Performance split between Shopee and TikTok Shop.</p>
</div>
<div class="flex items-center gap-4 text-caption-xs font-bold uppercase tracking-widest">
<div class="flex items-center gap-2">
<div class="w-3 h-3 bg-primary rounded-sm"></div>
<span>Shopee</span>
</div>
<div class="flex items-center gap-2">
<div class="w-3 h-3 bg-secondary rounded-sm"></div>
<span>TikTok Shop</span>
</div>
</div>
</div>
<div class="h-64 flex items-end justify-between gap-1 border-b border-outline-variant pb-2 relative">
<!-- Grid Lines -->
<div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
<div class="border-t border-dashed border-outline-variant w-full h-px"></div>
<div class="border-t border-dashed border-outline-variant w-full h-px"></div>
<div class="border-t border-dashed border-outline-variant w-full h-px"></div>
<div class="border-t border-dashed border-outline-variant w-full h-px"></div>
</div>
<!-- Bar Groups -->
<div class="flex-1 flex flex-col items-center group relative h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 60%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 40%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 21</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 75%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 55%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 22</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 90%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 70%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 23</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 65%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 45%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 24</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 82%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 60%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 25</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 55%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 85%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 26</span>
</div>
<div class="flex-1 flex flex-col items-center group h-full justify-end">
<div class="flex gap-1 items-end w-full px-2">
<div class="flex-1 bg-primary rounded-t-sm transition-all hover:opacity-80" style="height: 95%"></div>
<div class="flex-1 bg-secondary rounded-t-sm transition-all hover:opacity-80" style="height: 30%"></div>
</div>
<span class="text-[10px] text-on-surface-variant mt-2">Oct 27</span>
</div>
</div>
</div>
</section>
<!-- Row 3: Platform Distribution and Order Status -->
<section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
<div class="chart-container rounded-lg">
<h3 class="font-headline-lg text-headline-lg text-on-surface mb-6">Platform Distribution</h3>
<div class="flex items-center justify-between">
<div class="relative w-48 h-48">
<!-- Simulated Pie Chart with SVG -->
<svg class="w-full h-full transform -rotate-90" viewbox="0 0 36 36">
<circle cx="18" cy="18" fill="transparent" r="16" stroke="#e2e1ed" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="16" stroke="#0037ab" stroke-dasharray="60 100" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="16" stroke="#a33800" stroke-dasharray="25 100" stroke-dashoffset="-60" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="16" stroke="#D97706" stroke-dasharray="15 100" stroke-dashoffset="-85" stroke-width="4"></circle>
</svg>
</div>
<div class="flex-1 ml-10 space-y-4">
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-primary"></div>
<span class="font-label-sm text-on-surface">Shopee</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">60%</span>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-secondary"></div>
<span class="font-label-sm text-on-surface">TikTok Shop</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">25%</span>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-warning"></div>
<span class="font-label-sm text-on-surface">Lazada</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">15%</span>
</div>
</div>
</div>
</div>
<div class="chart-container rounded-lg">
<h3 class="font-headline-lg text-headline-lg text-on-surface mb-6">Order Status Breakdown</h3>
<div class="flex items-center justify-between">
<div class="relative w-48 h-48">
<svg class="w-full h-full transform -rotate-90" viewbox="0 0 36 36">
<circle cx="18" cy="18" fill="transparent" r="14" stroke="#e2e1ed" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="14" stroke="#16A34A" stroke-dasharray="75 100" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="14" stroke="#0037ab" stroke-dasharray="15 100" stroke-dashoffset="-75" stroke-width="4"></circle>
<circle cx="18" cy="18" fill="transparent" r="14" stroke="#ba1a1a" stroke-dasharray="10 100" stroke-dashoffset="-90" stroke-width="4"></circle>
</svg>
<div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
<span class="font-headline-lg text-headline-lg text-on-surface leading-none">12.4k</span>
<span class="text-[9px] uppercase font-bold text-on-surface-variant tracking-widest mt-1">Total</span>
</div>
</div>
<div class="flex-1 ml-10 space-y-4">
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-success"></div>
<span class="font-label-sm text-on-surface">Delivered</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">9,360</span>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-primary"></div>
<span class="font-label-sm text-on-surface">In Transit</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">1,872</span>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-error"></div>
<span class="font-label-sm text-on-surface">Cancelled</span>
</div>
<span class="font-code-sm text-on-surface-variant font-bold">1,248</span>
</div>
</div>
</div>
</div>
</section>
<!-- Row 4: Top 10 Best-selling Products -->
<section class="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm">
<div class="p-6 border-b border-outline-variant">
<h3 class="font-headline-lg text-headline-lg text-on-surface">Top 10 Best-selling Products</h3>
<p class="font-body-sm text-on-surface-variant">Ranked by total revenue generated across all stores.</p>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-surface-container-low">
<tr>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider">Rank</th>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider">Product Name</th>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider">SKU</th>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider">Sales</th>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider">Revenue</th>
<th class="px-6 py-3 text-[11px] uppercase font-bold text-on-surface-variant tracking-wider w-48">Revenue Share</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Rank 1 -->
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center bg-[#FFD700]/20 rounded-full">
<span class="material-symbols-outlined text-[#B8860B] text-[18px]" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">Nordic Pro Mechanical Keyboard</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">NP-MK-8821</td>
<td class="px-6 py-2 font-body-sm">2,841</td>
<td class="px-6 py-2 font-body-sm font-bold">$127,845</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 85%"></div>
</div>
</td>
</tr>
<!-- Rank 2 -->
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center bg-[#C0C0C0]/20 rounded-full">
<span class="material-symbols-outlined text-[#708090] text-[18px]" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">ErgoFlow Office Chair V2</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">EF-OC-009</td>
<td class="px-6 py-2 font-body-sm">1,204</td>
<td class="px-6 py-2 font-body-sm font-bold">$96,320</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 65%"></div>
</div>
</td>
</tr>
<!-- Rank 3 -->
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center bg-[#CD7F32]/20 rounded-full">
<span class="material-symbols-outlined text-[#8B4513] text-[18px]" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">UltraFocus Noise Cancelling Pods</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">UF-EP-441</td>
<td class="px-6 py-2 font-body-sm">4,521</td>
<td class="px-6 py-2 font-body-sm font-bold">$67,815</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 45%"></div>
</div>
</td>
</tr>
<!-- Rank 4+ -->
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center font-bold text-caption-xs text-on-surface-variant">4</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">SmartHome Central Hub</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">SH-HUB-91</td>
<td class="px-6 py-2 font-body-sm">842</td>
<td class="px-6 py-2 font-body-sm font-bold">$54,730</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 35%"></div>
</div>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center font-bold text-caption-xs text-on-surface-variant">5</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">DuoCharge Multi-Device Station</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">DC-ST-02</td>
<td class="px-6 py-2 font-body-sm">2,110</td>
<td class="px-6 py-2 font-body-sm font-bold">$42,200</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 25%"></div>
</div>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center font-bold text-caption-xs text-on-surface-variant">6</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">Minimalist Walnut Desk</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">WD-DK-81</td>
<td class="px-6 py-2 font-body-sm">115</td>
<td class="px-6 py-2 font-body-sm font-bold">$34,500</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 22%"></div>
</div>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center font-bold text-caption-xs text-on-surface-variant">7</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">SwiftFlow 100W Cable</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">SF-CB-USBC</td>
<td class="px-6 py-2 font-body-sm">1,540</td>
<td class="px-6 py-2 font-body-sm font-bold">$23,100</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 15%"></div>
</div>
</td>
</tr>
<tr class="hover:bg-surface-container-low transition-colors h-11">
<td class="px-6 py-2">
<div class="w-7 h-7 flex items-center justify-center font-bold text-caption-xs text-on-surface-variant">8</div>
</td>
<td class="px-6 py-2 font-label-sm text-on-surface">ProGrip Mouse Mat XL</td>
<td class="px-6 py-2 font-code-sm text-on-surface-variant">PG-MM-01</td>
<td class="px-6 py-2 font-body-sm">620</td>
<td class="px-6 py-2 font-body-sm font-bold">$15,500</td>
<td class="px-6 py-2">
<div class="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
<div class="bg-primary h-full" style="width: 10%"></div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div class="p-4 border-t border-outline-variant bg-surface-container-low flex justify-center">
<button class="text-primary font-label-sm hover:underline">View full leaderboard (Top 100)</button>
</div>
</section>
</main>
<!-- BottomNavBar for Mobile -->
<nav class="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container border-t border-outline-variant flex items-center justify-around z-50">
<button class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined">dashboard</span>
<span class="text-[10px]">Dashboard</span>
</button>
<button class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="text-[10px]">Orders</span>
</button>
<button class="flex flex-col items-center gap-1 text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">bar_chart</span>
<span class="text-[10px] font-bold">Reports</span>
</button>
<button class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined">settings</span>
<span class="text-[10px]">Settings</span>
</button>
</nav>
<script>
        // Micro-interactions and data simulations
        document.querySelectorAll('.group').forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Potential tooltip or hover logic
            });
        });

        // Add visual animation to chart bars on load
        window.addEventListener('DOMContentLoaded', () => {
            const bars = document.querySelectorAll('.bg-primary, .bg-secondary');
            bars.forEach((bar, index) => {
                const targetHeight = bar.style.height;
                bar.style.height = '0%';
                setTimeout(() => {
                    bar.style.transition = 'height 1s cubic-bezier(0.4, 0, 0.2, 1)';
                    bar.style.height = targetHeight;
                }, 100 * index / 2);
            });
        });
    </script>
</body></html>

<!-- Tạo vận đơn (Modal) -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Syncly Ops - Tạo vận đơn</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=JetBrains+Mono:wght@400&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&amp;family=Inter:wght@100..900&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            line-height: 1;
            text-transform: none;
            letter-spacing: normal;
            word-wrap: normal;
            white-space: nowrap;
            direction: ltr;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #c3c5d7;
            border-radius: 10px;
        }
        .modal-animate-in {
            animation: modalIn 0.2s ease-out forwards;
        }
        @keyframes modalIn {
            from { opacity: 0; transform: scale(0.98) translateY(10px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#370e00",
                        "secondary": "#a33800",
                        "warning": "#D97706",
                        "on-tertiary-container": "#ffc6b5",
                        "on-tertiary-fixed": "#3a0b00",
                        "primary-container": "#0f4cdb",
                        "on-secondary-container": "#fffbff",
                        "tertiary-fixed": "#ffdbd0",
                        "tertiary": "#7e2300",
                        "inverse-surface": "#2e3039",
                        "on-primary-fixed-variant": "#003ab3",
                        "inverse-primary": "#b6c4ff",
                        "on-error": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "on-primary-fixed": "#001550",
                        "surface-dim": "#d9d9e5",
                        "secondary-container": "#cd4800",
                        "on-tertiary-fixed-variant": "#842500",
                        "error": "#ba1a1a",
                        "surface-container-low": "#f3f2ff",
                        "secondary-fixed-dim": "#ffb59a",
                        "surface-container": "#ededf9",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#f0f0fc",
                        "surface": "#faf8ff",
                        "danger": "#DC2626",
                        "on-background": "#191b24",
                        "primary-fixed": "#dce1ff",
                        "surface-container-highest": "#e2e1ed",
                        "primary-fixed-dim": "#b6c4ff",
                        "primary": "#0037ab",
                        "on-secondary-fixed-variant": "#802a00",
                        "outline": "#747686",
                        "error-container": "#ffdad6",
                        "border-dark": "#30363D",
                        "bg-dark-secondary": "#161B22",
                        "bg-dark-elevated": "#1C2128",
                        "background": "#faf8ff",
                        "on-tertiary": "#ffffff",
                        "bg-dark-primary": "#0D1117",
                        "tertiary-container": "#a73100",
                        "success": "#16A34A",
                        "on-surface-variant": "#434655",
                        "on-secondary": "#ffffff",
                        "on-primary-container": "#c7d1ff",
                        "tertiary-fixed-dim": "#ffb59e",
                        "on-primary": "#ffffff",
                        "surface-container-high": "#e7e7f3",
                        "surface-variant": "#e2e1ed",
                        "secondary-fixed": "#ffdbce",
                        "outline-variant": "#c3c5d7",
                        "surface-container-lowest": "#ffffff",
                        "on-surface": "#191b24",
                        "surface-tint": "#1850df"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "sidebar-collapsed": "56px",
                        "container-padding": "24px",
                        "gutter": "16px",
                        "sidebar-width": "240px",
                        "topbar-height": "56px",
                        "base-unit": "4px"
                    },
                    "fontFamily": {
                        "body-base": ["Inter"],
                        "headline-lg": ["DM Sans"],
                        "headline-2xl": ["DM Sans"],
                        "code-sm": ["JetBrains Mono"],
                        "label-md": ["Inter"],
                        "headline-3xl": ["DM Sans"],
                        "label-sm": ["Inter"],
                        "headline-xl": ["DM Sans"],
                        "caption-xs": ["Inter"],
                        "body-sm": ["Inter"]
                    },
                    "fontSize": {
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
</head>
<body class="bg-background font-body-base text-on-background min-h-screen">
<!-- Global Background Wrapper -->
<div class="fixed inset-0 z-0">

</div>
<!-- UI Overlay for context -->
<nav class="fixed top-0 w-full h-56px bg-surface border-b border-outline-variant flex items-center justify-between px-container-padding z-50">
<div class="flex items-center gap-4">
<span class="font-headline-lg text-headline-lg font-bold text-primary">Syncly Ops</span>
<div class="h-6 w-px bg-outline-variant"></div>
<span class="font-label-md text-label-md text-on-surface-variant">Dashboard</span>
</div>
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:bg-surface-container-highest p-2 rounded-full transition-colors">notifications</span>
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:bg-surface-container-highest p-2 rounded-full transition-colors">apps</span>
<div class="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold overflow-hidden border border-outline-variant">
<img alt="Profile" class="w-full h-full object-cover" data-alt="A professional close-up headshot of a corporate user in a modern office setting. The lighting is bright and clean with a soft blue hue reflecting the high-density technical design system of Syncly Ops. The background shows a blurred high-tech workspace with glass and brushed metal textures." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUsrCRcH1z_9E3n6LbcOfKlBkXVHzrvgX4n2hFZelhkQfN7e_I9uwxcrh8Vh1NJIBbR9a0e3rvTz_jE0dMxs7EYTc4N-sO--DmNkJaWD-C2SiSHLBXN-eUno9nLYYdJEfnUqrhGKeFQ7ZPB2neZhmJPVRtn1ojyYlwO__aoFm2WBHimPHUF2h3SZSc2p8gLH0QCAG0db5czPkRWQRBJpjj_SvUTaS0e7jbIr8EyV-kL-ULZT6dJVgbgbU5wmAzF-i5hZBqjS-v_hA"/>
</div>
</div>
</nav>
<aside class="fixed left-0 top-topbar-height bottom-0 w-sidebar-width bg-surface-container-low border-r border-outline-variant flex flex-col py-4 z-40">
<div class="px-4 mb-6">
<div class="flex items-center gap-3 p-2 bg-primary-container/10 border border-primary/20 rounded-lg">
<div class="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
<span class="material-symbols-outlined">package_2</span>
</div>
<div>
<p class="font-label-sm text-label-sm font-bold text-primary">Syncly Ops</p>
<p class="text-[10px] uppercase tracking-wider text-on-surface-variant">Enterprise Tier</p>
</div>
</div>
</div>
<div class="flex-1 space-y-1">
<div class="flex items-center gap-3 px-4 py-2 hover:bg-surface-container-highest cursor-pointer text-on-surface-variant font-label-md transition-all">
<span class="material-symbols-outlined">dashboard</span>
<span>Dashboard</span>
</div>
<div class="flex items-center gap-3 px-4 py-2 bg-primary-container/10 border-l-4 border-primary text-primary font-semibold font-label-md">
<span class="material-symbols-outlined">shopping_cart</span>
<span>Orders</span>
</div>
<div class="flex items-center gap-3 px-4 py-2 hover:bg-surface-container-highest cursor-pointer text-on-surface-variant font-label-md transition-all">
<span class="material-symbols-outlined">inventory_2</span>
<span>Inventory</span>
</div>
</div>
</aside>
<!-- Modal Overlay -->
<div class="fixed inset-0 bg-inverse-surface/40 backdrop-blur-[2px] z-[60] flex items-center justify-center p-4">
<!-- Modal Container -->
<div class="modal-animate-in w-full max-w-[720px] bg-white dark:bg-bg-dark-primary shadow-2xl rounded-lg border border-outline-variant overflow-hidden flex flex-col max-h-[921px]">
<!-- Modal Header -->
<div class="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-lowest">
<div class="flex items-center gap-2">
<div class="w-8 h-8 bg-primary-container/10 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-primary text-[20px]">local_shipping</span>
</div>
<h2 class="font-headline-lg text-headline-lg text-on-surface">Tạo Vận Đơn Mới</h2>
</div>
<button class="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<!-- Modal Content (Scrollable) -->
<div class="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
<!-- Step 1: Carrier Selection -->
<section class="space-y-4">
<div class="flex items-center gap-2 mb-2">
<span class="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold">1</span>
<h3 class="font-label-md text-label-md font-bold text-on-surface">Chọn Đơn Vị Vận Chuyển</h3>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
<!-- Carrier Card: GHN -->
<label class="relative group cursor-pointer">
<input checked="" class="peer sr-only" name="carrier" type="radio"/>
<div class="p-4 border border-outline-variant rounded-lg bg-surface-container-lowest peer-checked:border-primary peer-checked:bg-primary-container/5 hover:border-primary/50 transition-all">
<div class="flex justify-between items-start mb-3">
<div class="w-10 h-10 bg-[#FF6B00]/10 rounded flex items-center justify-center overflow-hidden">
<img alt="GHN" class="w-8 h-8 object-contain" data-alt="Official logo of Giao Hang Nhanh carrier service in a professional, minimalist style. Clean orange background with white typography on a modern logistic tech platform interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ2kM2-2p-xM3HHibLremFun52bdqe0Cfa3LJSsXKoac1N3lwP-0FDJl2WnMZ1kuFZc2L7lmvaKAFbH3BGo-557sagJeDE_oyYmpvL4GqbmV1FgW61F-qVH8waUIxN8d7rD3XTUpkexKw-kmCEGLCGjjajM3fsW-quCPShECJvMQJs2BARbQhZNWeRH29Uv-ETqTVJ8X5Cf_xKPWHnRr9JnVWUZI6cw13m_v3PiwYdmFGcHYc-I34ow0F15eFC38q0Y79a0U0QVo4"/>
</div>
<span class="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<p class="font-label-md text-label-md font-bold text-on-surface">GHN</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant mb-2">Nhanh &amp; Tin cậy</p>
<div class="space-y-1">
<p class="font-label-sm text-label-sm text-primary font-bold">24.500đ</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">schedule</span>
                                        Dự kiến: 2 ngày
                                    </p>
</div>
</div>
</label>
<!-- Carrier Card: GHTK -->
<label class="relative group cursor-pointer">
<input class="peer sr-only" name="carrier" type="radio"/>
<div class="p-4 border border-outline-variant rounded-lg bg-surface-container-lowest peer-checked:border-primary peer-checked:bg-primary-container/5 hover:border-primary/50 transition-all">
<div class="flex justify-between items-start mb-3">
<div class="w-10 h-10 bg-[#06924D]/10 rounded flex items-center justify-center overflow-hidden">
<img alt="GHTK" class="w-8 h-8 object-contain" data-alt="Minimalist representation of Giao Hang Tiet Kiem logistics brand logo. Deep green professional tones, set against a clean studio background with industrial logistics aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3P2y3S473ls58CzwIyx7FpnAPv-SDPxrEmtFxExNuITnDyIwNGw3O7Yootmu2FeuAEVS8E7xMkIgzfLuw6l0pLG7zt2S5IO7_lbjozKabg9PcRCN4rMpWyaW94fEQXvSHKFDpC9XgEsmtWxrYxxXo7J0QlNbmFmB4CkucQ4mJfhWVD2i3wd8hKRQ4OZyPjmXAQnygZVZRTBAGJkSzeDoTufJQ6l86VCKL34CcRrBIPdmAez5pi0Xh2L2hTEbebaww-vF7m2xMGco"/>
</div>
<span class="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<p class="font-label-md text-label-md font-bold text-on-surface">GHTK</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant mb-2">Tiết kiệm</p>
<div class="space-y-1">
<p class="font-label-sm text-label-sm text-primary font-bold">21.000đ</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">schedule</span>
                                        Dự kiến: 3 ngày
                                    </p>
</div>
</div>
</label>
<!-- Carrier Card: Viettel Post -->
<label class="relative group cursor-pointer">
<input class="peer sr-only" name="carrier" type="radio"/>
<div class="p-4 border border-outline-variant rounded-lg bg-surface-container-lowest peer-checked:border-primary peer-checked:bg-primary-container/5 hover:border-primary/50 transition-all">
<div class="flex justify-between items-start mb-3">
<div class="w-10 h-10 bg-[#EE1B24]/10 rounded flex items-center justify-center overflow-hidden">
<img alt="Viettel" class="w-8 h-8 object-contain" data-alt="Official Viettel Post logo styled for a modern shipping dashboard. Vibrant red and white colors, high-contrast professional branding for national express delivery services." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcxlGbxoMAPOlGWuUNPZAnW1EvcOkBUbgsIBn18E6JIxc1vO7_QgT5q1PX1B0RPkeglRAo7ZT87lWxPAENcDq38cN7NQeZLV_cPmQ6eqQRoXqyRNEGOfwFh9ggDTB2qB-MRPHlVjfg_lcLYGY1IZfmh9Yf-iRDVm2GX84N2vRI1s4pPEwje2KMfaqUaDr8Qb0Tqn6Ja_FwendfbeNtAtwcFhPE0iXSer6C9c1iw0GH042tA5RuFWIYS38vzM0jCztm2rBgCxzVl-k"/>
</div>
<span class="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<p class="font-label-md text-label-md font-bold text-on-surface">Viettel Post</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant mb-2">Toàn quốc</p>
<div class="space-y-1">
<p class="font-label-sm text-label-sm text-primary font-bold">26.800đ</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">schedule</span>
                                        Dự kiến: 1.5 ngày
                                    </p>
</div>
</div>
</label>
</div>
</section>
<!-- Step 2: Configuration -->
<section class="space-y-6">
<div class="flex items-center gap-2">
<span class="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold">2</span>
<h3 class="font-label-md text-label-md font-bold text-on-surface">Cấu Hình Vận Đơn</h3>
</div>
<div class="grid grid-cols-2 gap-x-6 gap-y-4">
<!-- Weight/Dimensions Toggle Section -->
<div class="col-span-2 flex items-center justify-between p-3 bg-surface-container-low rounded-lg border border-outline-variant">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-on-surface-variant">straighten</span>
<div>
<p class="font-label-sm text-label-sm font-bold text-on-surface">Khối lượng &amp; Kích thước</p>
<p class="font-caption-xs text-caption-xs text-on-surface-variant">Tùy chọn chi tiết để tính phí chính xác</p>
</div>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" id="toggle-dimensions" type="checkbox" value=""/>
<div class="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<!-- Basic Inputs -->
<div class="col-span-1 space-y-1.5">
<label class="font-label-sm text-label-sm text-on-surface-variant">Khối lượng (gram)</label>
<div class="relative">
<input class="w-full h-9 px-3 border border-outline-variant rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none font-label-md" placeholder="500" type="number"/>
<span class="absolute right-3 top-2 font-caption-xs text-outline">gr</span>
</div>
</div>
<div class="col-span-1 space-y-1.5">
<label class="font-label-sm text-label-sm text-on-surface-variant">Tiền thu hộ (COD)</label>
<div class="relative">
<input class="w-full h-9 px-3 border border-outline-variant rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none font-label-md" placeholder="550.000" type="text"/>
<span class="absolute right-3 top-2 font-caption-xs text-outline">VND</span>
</div>
</div>
<!-- Notes Area -->
<div class="col-span-2 space-y-1.5">
<label class="font-label-sm text-label-sm text-on-surface-variant">Ghi chú vận chuyển</label>
<textarea class="w-full p-3 border border-outline-variant rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none font-label-md resize-none" placeholder="Ví dụ: Giao giờ hành chính, gọi điện trước khi giao..." rows="3"></textarea>
</div>
<!-- Shipping Policy -->
<div class="col-span-2 space-y-3">
<p class="font-label-sm text-label-sm text-on-surface-variant">Tùy chọn lấy hàng</p>
<div class="flex gap-4">
<label class="flex items-center gap-2 cursor-pointer">
<input checked="" class="w-4 h-4 text-primary border-outline focus:ring-primary" name="pickup" type="radio"/>
<span class="font-label-sm text-label-sm text-on-surface">Bưu cục lấy hàng</span>
</label>
<label class="flex items-center gap-2 cursor-pointer">
<input class="w-4 h-4 text-primary border-outline focus:ring-primary" name="pickup" type="radio"/>
<span class="font-label-sm text-label-sm text-on-surface">Gửi tại bưu cục</span>
</label>
</div>
</div>
</div>
</section>
</div>
<!-- Modal Footer -->
<div class="px-6 py-4 border-t border-outline-variant bg-surface-container-low flex flex-col md:flex-row items-center justify-between gap-4">
<button class="w-full md:w-auto px-6 py-2 rounded-lg border border-outline-variant font-label-sm text-on-surface hover:bg-surface-container-highest transition-colors font-medium">Hủy</button>
<div class="w-full md:w-auto flex flex-col md:flex-row gap-3">
<button class="w-full md:w-auto px-6 py-2 rounded-lg border border-primary text-primary hover:bg-primary-container/5 transition-all font-label-sm font-bold flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">print</span>
                        Tạo &amp; In
                    </button>
<button class="w-full md:w-auto px-8 py-2 rounded-lg bg-primary text-white hover:bg-[#2563EB] transition-all shadow-sm font-label-sm font-bold flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">add_task</span>
                        Tạo Vận Đơn
                    </button>
</div>
</div>
</div>
</div>
<!-- Background Decoration -->
<div class="fixed bottom-8 right-8 z-10 opacity-20 pointer-events-none">
<span class="material-symbols-outlined text-[120px] text-primary select-none" style="font-variation-settings: 'wght' 100;">local_shipping</span>
</div>
<script>
        // Simple Interaction logic for demo
        document.addEventListener('DOMContentLoaded', () => {
            const toggle = document.getElementById('toggle-dimensions');
            const inputs = document.querySelectorAll('input[type="number"], input[type="text"]');

            toggle.addEventListener('change', (e) => {
                if(e.target.checked) {
                    console.log('Dimension toggle enabled');
                    // In a real app, this would show more fields
                }
            });

            // Ripple effect logic could go here
        });
    </script>
</body></html>


<!-- Đăng nhập -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Đăng nhập | Syncly Ops</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&family=Inter:wght@100..900&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#003ab3",
                        "primary": "#0037ab",
                        "on-surface-variant": "#434655",
                        "on-surface": "#191b24",
                        "surface": "#faf8ff",
                        "secondary-fixed-dim": "#ffb59a",
                        "surface-tint": "#1850df",
                        "error": "#ba1a1a",
                        "bg-dark-elevated": "#1C2128",
                        "surface-variant": "#e2e1ed",
                        "surface-container-highest": "#e2e1ed",
                        "primary-fixed": "#dce1ff",
                        "bg-dark-secondary": "#161B22",
                        "bg-dark-primary": "#0D1117",
                        "secondary": "#a33800",
                        "danger": "#DC2626",
                        "secondary-fixed": "#ffdbce",
                        "on-tertiary-fixed-variant": "#842500",
                        "tertiary": "#7e2300",
                        "on-tertiary": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "surface-container": "#ededf9",
                        "tertiary-fixed": "#ffdbd0",
                        "secondary-container": "#cd4800",
                        "inverse-on-surface": "#f0f0fc",
                        "on-primary-container": "#c7d1ff",
                        "surface-container-high": "#e7e7f3",
                        "on-secondary-fixed-variant": "#802a00",
                        "primary-fixed-dim": "#b6c4ff",
                        "on-primary-fixed": "#001550",
                        "on-secondary-fixed": "#370e00",
                        "on-tertiary-fixed": "#3a0b00",
                        "inverse-primary": "#b6c4ff",
                        "surface-dim": "#d9d9e5",
                        "on-secondary-container": "#fffbff",
                        "on-primary": "#ffffff",
                        "primary-container": "#0f4cdb",
                        "inverse-surface": "#2e3039",
                        "warning": "#D97706",
                        "background": "#faf8ff",
                        "on-error": "#ffffff",
                        "tertiary-container": "#a73100",
                        "success": "#16A34A",
                        "on-tertiary-container": "#ffc6b5",
                        "outline-variant": "#c3c5d7",
                        "border-dark": "#30363D",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#ffb59e",
                        "surface-container-lowest": "#ffffff",
                        "error-container": "#ffdad6",
                        "surface-container-low": "#f3f2ff",
                        "on-secondary": "#ffffff",
                        "on-background": "#191b24",
                        "outline": "#747686"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "sidebar-width": "240px",
                        "topbar-height": "56px",
                        "container-padding": "24px",
                        "base-unit": "4px",
                        "sidebar-collapsed": "56px"
                    },
                    "fontFamily": {
                        "headline-lg": ["DM Sans"],
                        "headline-xl": ["DM Sans"],
                        "label-md": ["Inter"],
                        "body-base": ["Inter"],
                        "body-sm": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "headline-2xl": ["DM Sans"],
                        "label-sm": ["Inter"],
                        "headline-3xl": ["DM Sans"],
                        "caption-xs": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        body {
            background-color: #f9fafb; /* Light neutral background per prompt */
            font-family: 'Inter', sans-serif;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .auth-card {
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
        }
    </style>
</head>
<body class="flex flex-col min-h-screen">
<!-- Top Navigation Bar (Suppressed for focused login task, using as simple brand anchor) -->
<header class="flex justify-center items-center w-full px-container-padding h-topbar-height bg-surface border-b border-outline-variant">
<div class="font-headline-xl text-headline-xl font-bold text-primary">Syncly Ops</div>
</header>
<main class="flex-grow flex items-center justify-center px-gutter py-12 relative overflow-hidden">
<!-- Background Atmospheric Element -->
<div class="absolute inset-0 pointer-events-none opacity-20">
<div class="absolute top-0 right-0 w-96 h-96 bg-primary-fixed-dim rounded-full blur-3xl -mr-48 -mt-48"></div>
<div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary-fixed rounded-full blur-3xl -ml-48 -mb-48"></div>
</div>
<!-- Centered Auth Card -->
<div class="relative w-full max-w-[440px] bg-white p-8 md:p-10 rounded-xl auth-card border border-outline-variant z-10">
<!-- Header Section -->
<div class="text-center mb-8">
<h1 class="font-headline-2xl text-headline-2xl text-on-surface mb-2">Chào mừng trở lại</h1>
<p class="font-body-base text-body-base text-on-surface-variant">Đăng nhập vào hệ thống vận hành của bạn</p>
</div>
<!-- Form Section -->
<form class="space-y-5" id="loginForm">
<!-- Email Input -->
<div class="space-y-1.5">
<label class="block font-label-sm text-label-sm text-on-surface-variant" for="email">Email</label>
<div class="relative">
<input class="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-base text-body-base placeholder:text-outline" id="email" name="email" placeholder="name@company.com" required="" type="email"/>
</div>
</div>
<!-- Password Input -->
<div class="space-y-1.5">
<div class="flex justify-between items-center">
<label class="block font-label-sm text-label-sm text-on-surface-variant" for="password">Mật khẩu</label>
<a class="font-label-sm text-label-sm text-primary hover:underline transition-all" href="#">Quên mật khẩu?</a>
</div>
<div class="relative">
<input class="w-full h-11 px-4 pr-12 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-base text-body-base placeholder:text-outline" id="password" name="password" placeholder="••••••••" required="" type="password"/>
<button class="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" onclick="togglePassword()" type="button">
<span class="material-symbols-outlined" data-icon="visibility" id="passwordIcon">visibility</span>
</button>
</div>
</div>
<!-- Remember Me -->
<div class="flex items-center">
<input class="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary transition-all" id="remember" name="remember" type="checkbox"/>
<label class="ml-2 block font-body-sm text-body-sm text-on-surface-variant cursor-pointer" for="remember">Ghi nhớ đăng nhập</label>
</div>
<!-- Primary CTA -->
<button class="w-full h-11 bg-primary-container text-white font-label-md text-label-md rounded-lg hover:bg-primary-container/90 active:scale-[0.98] transition-all duration-100 flex items-center justify-center gap-2 shadow-sm" type="submit">
                    Đăng nhập
                    <span class="material-symbols-outlined text-[18px]" data-icon="arrow_forward">arrow_forward</span>
</button>
</form>
<!-- Social Auth Divider -->
<div class="relative my-8">
<div class="absolute inset-0 flex items-center">
<span class="w-full border-t border-outline-variant"></span>
</div>
<div class="relative flex justify-center text-caption-xs uppercase">
<span class="bg-white px-4 text-outline font-medium tracking-wider">Hoặc đăng nhập bằng</span>
</div>
</div>
<!-- Social Auth Button -->
<button class="w-full h-11 bg-white border border-outline-variant text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container transition-all duration-200 flex items-center justify-center gap-3">
<svg height="18" viewbox="0 0 18 18" width="18">
<path d="M17.64 9.20455C17.64 8.56636 17.5827 7.95273 17.4764 7.36364H9V10.845H13.8436C13.635 11.97 13.0009 12.9232 12.0477 13.5614V15.8195H14.9564C16.6582 14.2527 17.64 11.9455 17.64 9.20455Z" fill="#4285F4"></path>
<path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5614C11.2418 14.1014 10.2109 14.4205 9 14.4205C6.65591 14.4205 4.67182 12.8373 3.96409 10.71H0.957275V13.0418C2.43818 15.9832 5.48182 18 9 18Z" fill="#34A853"></path>
<path d="M3.96409 10.71C3.78409 10.17 3.68182 9.59318 3.68182 9C3.68182 8.40682 3.78409 7.83 3.96409 7.29V4.95818H0.957275C0.347727 6.17318 0 7.54773 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"></path>
<path d="M9 3.57955C10.3214 3.57955 11.5077 4.03364 12.4405 4.92545L15.0218 2.34409C13.4632 0.891818 11.4259 0 9 0C5.48182 0 2.43818 2.01682 0.957275 4.95818L3.96409 7.29C4.67182 5.16273 6.65591 3.57955 9 3.57955Z" fill="#EA4335"></path>
</svg>
                Google
            </button>
<!-- Footer Section -->
<div class="mt-10 text-center">
<p class="font-body-base text-body-base text-on-surface-variant">
                    Chưa có tài khoản? 
                    <a class="text-primary font-semibold hover:underline decoration-2 underline-offset-4 ml-1" href="#">Đăng ký ngay</a>
</p>
</div>
</div>
</main>
<!-- Footer Component from JSON Context -->
<footer class="w-full py-4 px-container-padding flex flex-col md:flex-row justify-between items-center gap-4 bg-surface border-t border-outline-variant">
<div class="font-caption-xs text-caption-xs text-on-surface-variant">© 2024 Syncly Operations System. All rights reserved.</div>
<div class="flex gap-6">
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Security</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Status</a>
</div>
</footer>
<script>
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const passwordIcon = document.getElementById('passwordIcon');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passwordIcon.innerText = 'visibility_off';
            } else {
                passwordInput.type = 'password';
                passwordIcon.innerText = 'visibility';
            }
        }

        // Form submission micro-interaction
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin" data-icon="progress_activity">progress_activity</span>';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.disabled = false;
                alert('Hệ thống đang xác thực thông tin đăng nhập của bạn...');
            }, 1500);
        });
    </script>
</body></html>

<!-- Đăng ký tài khoản -->
<!DOCTYPE html><html class="light" lang="vi"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Syncly Ops - Đăng ký</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#003ab3",
                        "primary": "#0037ab",
                        "on-surface-variant": "#434655",
                        "on-surface": "#191b24",
                        "surface": "#faf8ff",
                        "secondary-fixed-dim": "#ffb59a",
                        "surface-tint": "#1850df",
                        "error": "#ba1a1a",
                        "bg-dark-elevated": "#1C2128",
                        "surface-variant": "#e2e1ed",
                        "surface-container-highest": "#e2e1ed",
                        "primary-fixed": "#dce1ff",
                        "bg-dark-secondary": "#161B22",
                        "bg-dark-primary": "#0D1117",
                        "secondary": "#a33800",
                        "danger": "#DC2626",
                        "secondary-fixed": "#ffdbce",
                        "on-tertiary-fixed-variant": "#842500",
                        "tertiary": "#7e2300",
                        "on-tertiary": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "surface-container": "#ededf9",
                        "tertiary-fixed": "#ffdbd0",
                        "secondary-container": "#cd4800",
                        "inverse-on-surface": "#f0f0fc",
                        "on-primary-container": "#c7d1ff",
                        "surface-container-high": "#e7e7f3",
                        "on-secondary-fixed-variant": "#802a00",
                        "primary-fixed-dim": "#b6c4ff",
                        "on-primary-fixed": "#001550",
                        "on-secondary-fixed": "#370e00",
                        "on-tertiary-fixed": "#3a0b00",
                        "inverse-primary": "#b6c4ff",
                        "surface-dim": "#d9d9e5",
                        "on-secondary-container": "#fffbff",
                        "on-primary": "#ffffff",
                        "primary-container": "#0f4cdb",
                        "inverse-surface": "#2e3039",
                        "warning": "#D97706",
                        "background": "#faf8ff",
                        "on-error": "#ffffff",
                        "tertiary-container": "#a73100",
                        "success": "#16A34A",
                        "on-tertiary-container": "#ffc6b5",
                        "outline-variant": "#c3c5d7",
                        "border-dark": "#30363D",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#ffb59e",
                        "surface-container-lowest": "#ffffff",
                        "error-container": "#ffdad6",
                        "surface-container-low": "#f3f2ff",
                        "on-secondary": "#ffffff",
                        "on-background": "#191b24",
                        "outline": "#747686"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "sidebar-width": "240px",
                        "topbar-height": "56px",
                        "container-padding": "24px",
                        "base-unit": "4px",
                        "sidebar-collapsed": "56px"
                    },
                    "fontFamily": {
                        "headline-lg": ["DM Sans"],
                        "headline-xl": ["DM Sans"],
                        "label-md": ["Inter"],
                        "body-base": ["Inter"],
                        "body-sm": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "headline-2xl": ["DM Sans"],
                        "label-sm": ["Inter"],
                        "headline-3xl": ["DM Sans"],
                        "caption-xs": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #faf8ff;
            font-family: 'Inter', sans-serif;
        }
        .auth-card {
            box-shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
            border: 1px solid #e2e1ed;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .strength-bar {
            transition: width 0.3s ease, background-color 0.3s ease;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col">
<!-- Subtle Background Shader for Atmosphere -->
<div class="fixed inset-0 -z-10 overflow-hidden opacity-40">

</div>
<!-- Main Content Canvas -->
<main class="flex-grow flex items-center justify-center p-gutter">
<div class="w-full max-w-[440px] bg-white dark:bg-bg-dark-secondary p-8 rounded-lg auth-card">
<!-- Brand Anchor -->
<div class="flex flex-col items-center mb-8">
<div class="mb-4">
<span class="font-headline-xl text-headline-xl font-bold text-primary dark:text-primary-fixed-dim">Syncly Ops</span>
</div>
<h1 class="font-headline-2xl text-headline-2xl text-on-surface mb-2">Bắt đầu với Syncly</h1>
<p class="font-body-base text-body-base text-on-surface-variant text-center">Nền tảng vận hành đa sàn cho doanh nghiệp</p>
</div>
<!-- Signup Form -->
<form class="space-y-4" onsubmit="return false;">
<!-- Full Name -->
<div class="space-y-1">
<label class="font-label-sm text-label-sm text-on-surface-variant block" for="fullname">Họ và tên</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">person</span>
<input class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-sm text-body-sm outline-none" id="fullname" name="fullname" placeholder="Nguyễn Văn A" type="text">
</div>
</div>
<!-- Business Email -->
<div class="space-y-1">
<label class="font-label-sm text-label-sm text-on-surface-variant block" for="email">Email công việc</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">mail</span>
<input class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-sm text-body-sm outline-none" id="email" name="email" placeholder="name@company.com" type="email">
</div>
</div>
<!-- Password -->
<div class="space-y-1">
<label class="font-label-sm text-label-sm text-on-surface-variant block" for="password">Mật khẩu</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">lock</span>
<input class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-sm text-body-sm outline-none" id="password" name="password" oninput="updateStrength(this.value)" placeholder="••••••••" type="password">
</div>
<!-- Password Strength Indicator -->
<div class="p-3 bg-surface-container rounded border border-outline-variant/50 mt-2">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-primary text-[16px]">info</span>
<span class="font-label-sm text-label-sm text-on-surface">Yêu cầu bảo mật:</span>
</div>
<ul class="space-y-1">
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-success text-[14px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                            Ít nhất 8 ký tự
                        </li>
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-outline text-[14px]">radio_button_unchecked</span>
                            Bao gồm chữ cái, chữ số và ký tự đặc biệt
                        </li>
</ul>
</div>
</div>
<!-- Confirm Password -->
<div class="space-y-1">
<label class="font-label-sm text-label-sm text-on-surface-variant block" for="confirm_password">Xác nhận mật khẩu</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">lock_reset</span>
<input class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-sm text-body-sm outline-none" id="confirm_password" name="confirm_password" placeholder="••••••••" type="password">
</div>
</div>
<!-- Agreement -->
<div class="flex items-start gap-3 py-2">
<input class="mt-1 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary" id="terms" name="terms" type="checkbox">
<label class="font-caption-xs text-caption-xs text-on-surface-variant leading-tight" for="terms">
                        Tôi đồng ý với <a class="text-primary hover:underline transition-all" href="#">Điều khoản dịch vụ</a> và <a class="text-primary hover:underline transition-all" href="#">Chính sách bảo mật</a> của Syncly.
                    </label>
</div>
<!-- CTA -->
<button class="w-full py-3 bg-primary-container text-on-primary font-label-md text-label-md rounded hover:bg-primary transition-all active:opacity-80 flex items-center justify-center gap-2 mt-4 shadow-sm" type="submit">
                    Tạo tài khoản
                    <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
</button>
</form>
<!-- Footer Links -->
<div class="mt-8 pt-6 border-t border-outline-variant dark:border-border-dark flex flex-col items-center">
<p class="font-body-sm text-body-sm text-on-surface-variant">
                    Đã có tài khoản? <a class="text-primary font-semibold hover:underline transition-all" href="#">Đăng nhập</a>
</p>
<div class="mt-6 flex gap-4 grayscale opacity-60">
<span class="material-symbols-outlined text-[24px]">verified_user</span>
<span class="material-symbols-outlined text-[24px]">security</span>
<span class="material-symbols-outlined text-[24px]">shield</span>
</div>
</div>
</div>
</main>
<!-- Footer Component from JSON Anchor -->
<footer class="w-full py-4 px-container-padding flex flex-col md:flex-row justify-between items-center gap-4 bg-surface dark:bg-bg-dark-primary border-t border-outline-variant dark:border-border-dark mt-auto">
<div class="font-caption-xs text-caption-xs text-on-surface-variant dark:text-outline">
            © 2024 Syncly Operations System. All rights reserved.
        </div>
<div class="flex gap-6">
<a class="font-caption-xs text-caption-xs text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all duration-200" href="#">Privacy Policy</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all duration-200" href="#">Terms of Service</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all duration-200" href="#">Security</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all duration-200" href="#">Status</a>
</div>
</footer>
<script>
        function updateStrength(value) {
            const meter = document.getElementById('strength-meter');
            const text = document.getElementById('strength-text');

            let strength = 0;
            if (value.length > 5) strength += 25;
            if (value.match(/[a-z]/) && value.match(/[A-Z]/)) strength += 25;
            if (value.match(/\d/)) strength += 25;
            if (value.match(/[^a-zA-Z\d]/)) strength += 25;

            meter.style.width = strength + '%';

            if (strength === 0) {
                meter.className = 'h-full w-0 strength-bar bg-error';
                text.innerText = 'Độ bảo mật: Thấp';
                text.className = 'font-caption-xs text-caption-xs text-outline text-right';
            } else if (strength <= 50) {
                meter.className = 'h-full strength-bar bg-error';
                text.innerText = 'Độ bảo mật: Yếu';
                text.className = 'font-caption-xs text-caption-xs text-error text-right';
            } else if (strength <= 75) {
                meter.className = 'h-full strength-bar bg-warning';
                text.innerText = 'Độ bảo mật: Trung bình';
                text.className = 'font-caption-xs text-caption-xs text-warning text-right';
            } else {
                meter.className = 'h-full strength-bar bg-success';
                text.innerText = 'Độ bảo mật: Mạnh';
                text.className = 'font-caption-xs text-caption-xs text-success text-right';
            }
        }
    </script>


</body></html>

<!-- Quên mật khẩu -->
<!DOCTYPE html><html class="light" lang="vi"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&amp;family=Inter:wght@100..900&amp;family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#003ab3",
                        "primary": "#0037ab",
                        "on-surface-variant": "#434655",
                        "on-surface": "#191b24",
                        "surface": "#faf8ff",
                        "secondary-fixed-dim": "#ffb59a",
                        "surface-tint": "#1850df",
                        "error": "#ba1a1a",
                        "bg-dark-elevated": "#1C2128",
                        "surface-variant": "#e2e1ed",
                        "surface-container-highest": "#e2e1ed",
                        "primary-fixed": "#dce1ff",
                        "bg-dark-secondary": "#161B22",
                        "bg-dark-primary": "#0D1117",
                        "secondary": "#a33800",
                        "danger": "#DC2626",
                        "secondary-fixed": "#ffdbce",
                        "on-tertiary-fixed-variant": "#842500",
                        "tertiary": "#7e2300",
                        "on-tertiary": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "surface-container": "#ededf9",
                        "tertiary-fixed": "#ffdbd0",
                        "secondary-container": "#cd4800",
                        "inverse-on-surface": "#f0f0fc",
                        "on-primary-container": "#c7d1ff",
                        "surface-container-high": "#e7e7f3",
                        "on-secondary-fixed-variant": "#802a00",
                        "primary-fixed-dim": "#b6c4ff",
                        "on-primary-fixed": "#001550",
                        "on-secondary-fixed": "#370e00",
                        "on-tertiary-fixed": "#3a0b00",
                        "inverse-primary": "#b6c4ff",
                        "surface-dim": "#d9d9e5",
                        "on-secondary-container": "#fffbff",
                        "on-primary": "#ffffff",
                        "primary-container": "#0f4cdb",
                        "inverse-surface": "#2e3039",
                        "warning": "#D97706",
                        "background": "#faf8ff",
                        "on-error": "#ffffff",
                        "tertiary-container": "#a73100",
                        "success": "#16A34A",
                        "on-tertiary-container": "#ffc6b5",
                        "outline-variant": "#c3c5d7",
                        "border-dark": "#30363D",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#ffb59e",
                        "surface-container-lowest": "#ffffff",
                        "error-container": "#ffdad6",
                        "surface-container-low": "#f3f2ff",
                        "on-secondary": "#ffffff",
                        "on-background": "#191b24",
                        "outline": "#747686"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "sidebar-width": "240px",
                        "topbar-height": "56px",
                        "container-padding": "24px",
                        "base-unit": "4px",
                        "sidebar-collapsed": "56px"
                    },
                    "fontFamily": {
                        "headline-lg": ["DM Sans"],
                        "headline-xl": ["DM Sans"],
                        "label-md": ["Inter"],
                        "body-base": ["Inter"],
                        "body-sm": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "headline-2xl": ["DM Sans"],
                        "label-sm": ["Inter"],
                        "headline-3xl": ["DM Sans"],
                        "caption-xs": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #faf8ff;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .auth-card {
            box-shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col justify-center items-center p-gutter">
<!-- Background subtle texture -->
<div class="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
<svg height="100%" width="100%">
<pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
<path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="1"></path>
</pattern>
<rect fill="url(#grid)" height="100%" width="100%"></rect>
</svg>
</div>
<main class="relative z-10 w-full max-w-[440px] flex flex-col items-center">
<!-- Logo Section -->
<div class="mb-8 flex flex-col items-center gap-2">
<h1 class="font-headline-xl text-headline-xl font-bold text-primary">Syncly Ops</h1>
</div>
<!-- Main Auth Card -->
<div class="w-full bg-white border border-outline-variant rounded-lg auth-card overflow-hidden">
<div class="p-8 md:p-10 flex flex-col items-center text-center">
<!-- Icon Header -->
<div class="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-6 text-primary">
<span class="material-symbols-outlined text-[28px]" data-icon="lock_reset">lock_reset</span>
</div>
<!-- Titles -->
<h2 class="font-headline-2xl text-headline-2xl text-on-surface mb-2">Quên mật khẩu?</h2>
<p class="font-body-base text-body-base text-on-surface-variant max-w-[320px] mb-8">
                    Nhập email của bạn và chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu
                </p>
<!-- Form -->
<form class="w-full space-y-6" id="forgot-password-form" onsubmit="return false;">
<div class="space-y-1.5 text-left">
<label class="font-label-sm text-label-sm text-on-surface-variant ml-1" for="email">Email</label>
<div class="relative">
<input class="w-full h-11 px-4 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150" id="email" name="email" placeholder="name@company.com" required="" type="email">
</div>
</div>
<!-- CTA Button -->
<button class="w-full h-11 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:bg-primary-container transition-colors duration-100 flex items-center justify-center gap-2 active:opacity-80" id="submit-btn" type="submit">
<span class="">Gửi link khôi phục</span>
<span class="material-symbols-outlined text-[20px]" data-icon="arrow_forward">arrow_forward</span>
</button>
<div class="p-4 bg-surface-container rounded-lg border border-outline-variant/50">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-primary text-[16px]">info</span>
<span class="font-label-sm text-label-sm text-on-surface">Yêu cầu mật khẩu mới:</span>
</div>
<ul class="space-y-1.5">
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-outline text-[14px]">radio_button_unchecked</span>
                            Ít nhất 8 ký tự
                        </li>
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-outline text-[14px]">radio_button_unchecked</span>
                            Bao gồm chữ cái, chữ số và ký tự đặc biệt
                        </li>
</ul>
</div></form>
<!-- Success State (Hidden by default) -->
<div class="hidden w-full space-y-4 py-4 animate-in fade-in zoom-in duration-300" id="success-message">
<div class="flex items-center gap-3 p-4 bg-success/10 border border-success/20 rounded-lg text-success">
<span class="material-symbols-outlined" data-icon="check_circle">check_circle</span>
<p class="font-body-sm text-body-sm text-left">Email khôi phục đã được gửi thành công. Vui lòng kiểm tra hộp thư của bạn.</p>
</div>
</div>
</div>
<!-- Footer Action -->
<div class="bg-surface-container-low border-t border-outline-variant p-5 text-center">
<a class="inline-flex items-center gap-2 font-label-sm text-label-sm text-primary hover:underline transition-all" href="/login">
<span class="material-symbols-outlined text-[18px]" data-icon="keyboard_backspace">keyboard_backspace</span>
                    Quay lại Đăng nhập
                </a>
</div>
</div>
<!-- Additional Support Links -->
<p class="mt-8 font-caption-xs text-caption-xs text-outline text-center">
            Bạn cần hỗ trợ thêm? <a class="text-on-surface-variant hover:text-primary underline" href="#">Liên hệ trung tâm trợ giúp</a>
</p>
</main>
<!-- Footer Copyright (from Shared Components) -->
<footer class="fixed bottom-0 w-full py-4 px-container-padding flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant bg-surface">
<span class="font-caption-xs text-caption-xs text-on-surface-variant">© 2024 Syncly Operations System. All rights reserved.</span>
<div class="flex gap-4">
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Privacy Policy</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Terms of Service</a>
<a class="font-caption-xs text-caption-xs text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Security</a>
</div>
</footer>
<script>
        // Micro-interaction for form submission
        const form = document.getElementById('forgot-password-form');
        const submitBtn = document.getElementById('submit-btn');
        const successMsg = document.getElementById('success-message');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Loading state
            const originalContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Đang xử lý...</span>
            `;

            // Simulate API call
            setTimeout(() => {
                form.classList.add('hidden');
                successMsg.classList.remove('hidden');
                submitBtn.classList.add('hidden');
            }, 1200);
        });
    </script>


</body></html>

<!-- Đổi mật khẩu -->
<!DOCTYPE html>

<html class="light" lang="vi"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Đổi mật khẩu | Syncly Ops</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&amp;family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&amp;family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-surface-variant": "#434655",
                        "warning": "#D97706",
                        "tertiary": "#7e2300",
                        "surface-variant": "#e2e1ed",
                        "bg-dark-elevated": "#1C2128",
                        "surface": "#faf8ff",
                        "inverse-primary": "#b6c4ff",
                        "on-secondary-fixed-variant": "#802a00",
                        "error-container": "#ffdad6",
                        "surface-dim": "#d9d9e5",
                        "on-surface": "#191b24",
                        "tertiary-fixed": "#ffdbd0",
                        "bg-dark-primary": "#0D1117",
                        "background": "#faf8ff",
                        "on-error": "#ffffff",
                        "on-tertiary-fixed-variant": "#842500",
                        "bg-dark-secondary": "#161B22",
                        "surface-container-lowest": "#ffffff",
                        "surface-container-highest": "#e2e1ed",
                        "error": "#ba1a1a",
                        "success": "#16A34A",
                        "primary": "#0037ab",
                        "on-secondary-fixed": "#370e00",
                        "surface-container-low": "#f3f2ff",
                        "secondary-fixed": "#ffdbce",
                        "on-secondary": "#ffffff",
                        "on-secondary-container": "#fffbff",
                        "tertiary-container": "#a73100",
                        "on-background": "#191b24",
                        "on-tertiary-fixed": "#3a0b00",
                        "primary-fixed": "#dce1ff",
                        "outline-variant": "#c3c5d7",
                        "inverse-on-surface": "#f0f0fc",
                        "secondary-fixed-dim": "#ffb59a",
                        "tertiary-fixed-dim": "#ffb59e",
                        "secondary-container": "#cd4800",
                        "on-primary-fixed": "#001550",
                        "inverse-surface": "#2e3039",
                        "on-error-container": "#93000a",
                        "surface-container": "#ededf9",
                        "primary-fixed-dim": "#b6c4ff",
                        "on-primary-fixed-variant": "#003ab3",
                        "secondary": "#a33800",
                        "border-dark": "#30363D",
                        "on-tertiary": "#ffffff",
                        "surface-bright": "#faf8ff",
                        "surface-tint": "#1850df",
                        "surface-container-high": "#e7e7f3",
                        "primary-container": "#0f4cdb",
                        "on-primary-container": "#c7d1ff",
                        "on-tertiary-container": "#ffc6b5",
                        "danger": "#DC2626",
                        "outline": "#747686",
                        "on-primary": "#ffffff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "container-padding": "24px",
                        "base-unit": "4px",
                        "topbar-height": "56px",
                        "sidebar-collapsed": "56px",
                        "sidebar-width": "240px"
                    },
                    "fontFamily": {
                        "headline-xl": ["DM Sans"],
                        "headline-2xl": ["DM Sans"],
                        "headline-3xl": ["DM Sans"],
                        "body-base": ["Inter"],
                        "label-md": ["Inter"],
                        "headline-lg": ["DM Sans"],
                        "code-sm": ["JetBrains Mono"],
                        "body-sm": ["Inter"],
                        "label-sm": ["Inter"],
                        "caption-xs": ["Inter"]
                    },
                    "fontSize": {
                        "headline-xl": ["22px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "headline-2xl": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "headline-3xl": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-base": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
                        "label-md": ["15px", {"lineHeight": "24px", "fontWeight": "500"}],
                        "headline-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}],
                        "code-sm": ["12px", {"lineHeight": "18px", "fontWeight": "400"}],
                        "body-sm": ["13px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "label-sm": ["13px", {"lineHeight": "18px", "fontWeight": "500"}],
                        "caption-xs": ["11px", {"lineHeight": "16px", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        body {
            font-family: 'Inter', sans-serif;
            background-color: #faf8ff;
        }
        .technical-grid {
            background-image: radial-gradient(circle, #e2e1ed 1px, transparent 1px);
            background-size: 24px 24px;
        }
        .input-focus-ring:focus {
            outline: none;
            border-color: #0037ab;
            box-shadow: 0 0 0 2px rgba(0, 55, 171, 0.15);
        }
    </style>
</head>
<body class="flex items-center justify-center min-h-screen relative overflow-hidden bg-background">
<!-- Background Technical Texture -->
<div class="absolute inset-0 technical-grid opacity-30 pointer-events-none"></div>
<div class="absolute top-0 right-0 p-8 pointer-events-none opacity-20">
<span class="font-code-sm text-code-sm text-outline select-none">SYSTEM_AUTH_V2.04</span>
</div>
<!-- Main Content Container -->
<main class="w-full max-w-[440px] px-gutter z-10">
<div class="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-lg overflow-hidden transition-all duration-300">
<!-- Branding Header -->
<div class="p-8 pb-0 flex flex-col items-center">
<div class="flex items-center gap-2 mb-6">
<div class="w-10 h-10 bg-primary-container rounded flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">sync_alt</span>
</div>
<span class="font-headline-xl text-headline-xl font-bold text-primary tracking-tight">Syncly Ops</span>
</div>
<h1 class="font-headline-2xl text-headline-2xl text-on-surface mb-2">Đổi mật khẩu</h1>
<p class="font-body-sm text-body-sm text-on-surface-variant text-center max-w-[280px]">
                    Vui lòng nhập mật khẩu hiện tại và mật khẩu mới để cập nhật bảo mật tài khoản.
                </p>
</div>
<!-- Form Content -->
<form class="p-8 space-y-5" onsubmit="return false;">
<!-- Current Password -->
<div class="space-y-1.5">
<label class="block font-label-sm text-label-sm text-on-surface-variant" for="current_password">Mật khẩu hiện tại</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">lock</span>
<input class="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant rounded font-body-base text-body-base input-focus-ring transition-all placeholder:text-outline/50" id="current_password" name="current_password" placeholder="••••••••" type="password"/>
</div>
</div>
<!-- Divider with Label -->
<div class="relative flex py-2 items-center">
<div class="flex-grow border-t border-outline-variant/50"></div>
<span class="flex-shrink mx-4 text-outline font-caption-xs text-caption-xs uppercase tracking-widest">Thông tin mới</span>
<div class="flex-grow border-t border-outline-variant/50"></div>
</div>
<!-- New Password -->
<div class="space-y-1.5">
<label class="block font-label-sm text-label-sm text-on-surface-variant" for="new_password">Mật khẩu mới</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">key</span>
<input class="w-full pl-10 pr-10 py-2.5 bg-surface border border-outline-variant rounded font-body-base text-body-base input-focus-ring transition-all placeholder:text-outline/50" id="new_password" name="new_password" placeholder="Tối thiểu 8 ký tự" type="password"/>
<button class="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" type="button">
<span class="material-symbols-outlined text-[20px]">visibility</span>
</button>
</div>
</div>
<!-- Confirm New Password -->
<div class="space-y-1.5">
<label class="block font-label-sm text-label-sm text-on-surface-variant" for="confirm_password">Xác nhận mật khẩu mới</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">verified_user</span>
<input class="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant rounded font-body-base text-body-base input-focus-ring transition-all placeholder:text-outline/50" id="confirm_password" name="confirm_password" placeholder="Nhập lại mật khẩu mới" type="password"/>
</div>
</div>
<!-- Requirements Badge -->
<div class="p-3 bg-surface-container rounded border border-outline-variant/50">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-primary text-[16px]">info</span>
<span class="font-label-sm text-label-sm text-on-surface">Yêu cầu bảo mật:</span>
</div>
<ul class="space-y-1">
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-success text-[14px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                            Ít nhất 8 ký tự
                        </li>
<li class="flex items-center gap-2 font-caption-xs text-caption-xs text-on-surface-variant">
<span class="material-symbols-outlined text-outline text-[14px]">radio_button_unchecked</span>
                            Bao gồm chữ cái, chữ số và ký tự đặc biệt
                        </li>
</ul>
</div>
<!-- Actions -->
<div class="space-y-3 pt-2">
<button class="w-full bg-primary-container text-on-primary-container py-3 rounded font-label-md text-label-md hover:bg-primary transition-colors duration-200 active:opacity-80 flex items-center justify-center gap-2" type="submit">
<span>Cập nhật mật khẩu</span>
</button>
<a class="w-full flex items-center justify-center gap-2 py-2.5 font-label-sm text-label-sm text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all rounded group" href="#">
<span class="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-1">arrow_back</span>
                        Quay lại Cài đặt
                    </a>
</div>
</form>
<!-- Footer Meta -->
<div class="px-8 py-4 bg-surface-container-low border-t border-outline-variant/30 flex justify-between items-center">
<span class="font-caption-xs text-caption-xs text-outline">Last login: 14 Oct, 09:21</span>
<span class="font-caption-xs text-caption-xs text-outline">Secure Session: SSL/TLS</span>
</div>
</div>
<!-- System Footer -->
<footer class="mt-8 text-center space-y-4">
<p class="font-caption-xs text-caption-xs text-outline">
                © 2024 Syncly Operations System. All rights reserved.
            </p>
<div class="flex justify-center gap-6">
<a class="font-caption-xs text-caption-xs text-outline hover:text-primary underline-offset-4 hover:underline" href="#">Privacy Policy</a>
<a class="font-caption-xs text-caption-xs text-outline hover:text-primary underline-offset-4 hover:underline" href="#">Terms of Service</a>
<a class="font-caption-xs text-caption-xs text-outline hover:text-primary underline-offset-4 hover:underline" href="#">Security</a>
</div>
</footer>
</main>
<!-- Visual Polish: Status Indicators -->
<div class="fixed bottom-6 right-6 hidden lg:flex flex-col gap-2">
<div class="flex items-center gap-3 px-4 py-2 bg-surface-container-highest/80 backdrop-blur border border-outline-variant rounded-full shadow-sm">
<div class="w-2 h-2 rounded-full bg-success animate-pulse"></div>
<span class="font-caption-xs text-caption-xs text-on-surface font-medium uppercase tracking-wider">Syncly Server: Online</span>
</div>
</div>
<script>
        // Simple micro-interactions
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.parentElement.classList.add('scale-[1.01]');
            });
            input.addEventListener('blur', () => {
                input.parentElement.parentElement.classList.remove('scale-[1.01]');
            });
        });

        // Toggle Password Visibility Logic
        const visibilityBtn = document.querySelector('button[type="button"]');
        const passwordInput = document.getElementById('new_password');
        
        if (visibilityBtn && passwordInput) {
            visibilityBtn.addEventListener('click', () => {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                visibilityBtn.children[0].textContent = isPassword ? 'visibility_off' : 'visibility';
            });
        }
    </script>
</body></html>