# Design Guidelines: Supplier Management System

## Design Approach
**Design System:** Ant Design-inspired Enterprise Application
**Rationale:** Data-heavy B2B platform requiring clarity, efficiency, and professional presentation. Focus on information hierarchy and workflow optimization over visual flair.

## Core Design Principles
1. **Data First:** Clear presentation of supplier information, contract details, and status indicators
2. **Workflow Efficiency:** Minimal clicks to complete tasks, clear action paths
3. **Professional Credibility:** Clean, trustworthy interface suitable for business operations

## Typography
- **Primary Font:** Inter or system-ui (-apple-system, BlinkMacSystemFont)
- **Headings:** font-semibold to font-bold (H1: text-2xl, H2: text-xl, H3: text-lg)
- **Body:** text-base (16px), line-height relaxed
- **Labels/Metadata:** text-sm, text-gray-600
- **Data Tables:** text-sm for density, font-medium for headers

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card spacing: p-6
- Table cell padding: px-4 py-3
- Form field spacing: space-y-4

**Container Strategy:**
- Main content: max-w-7xl mx-auto px-6
- Cards/Panels: w-full with appropriate internal padding
- Forms: max-w-2xl for single column, max-w-4xl for multi-column

## Component Library

### Navigation
- **Top Bar:** Fixed header with logo, main navigation, user profile/notifications
- **Sidebar (Optional):** Collapsible left sidebar for primary navigation (供应商管理, 合同管理, 审核中心)
- **Breadcrumbs:** Show current location within hierarchy

### Data Tables
- **Supplier List:** Sortable columns (名称, 类别, 状态, 注册时间, 操作)
- **Contract List:** Status badges, expiry date highlighting, document links
- **Pagination:** Bottom-aligned with page size selector
- **Filters:** Top-aligned filter bar with search, status dropdown, date range
- **Row Actions:** Inline action buttons (查看, 编辑, 删除) or dropdown menu

### Forms
- **Supplier Onboarding:** Multi-step form with progress indicator
  - Step 1: Basic company info (公司名称, 统一社会信用代码, 注册地址)
  - Step 2: Contact details (联系人, 电话, 邮箱)
  - Step 3: Qualifications (营业执照, 资质证书 upload)
- **Input Fields:** Standard text inputs with labels above, helper text below
- **File Upload:** Drag-and-drop area with file list preview
- **Form Actions:** Right-aligned buttons (取消 secondary, 提交 primary)

### Cards & Panels
- **Supplier Detail Card:** Header with name/status, sections for basic info, contacts, qualifications
- **Contract Card:** Title, parties, dates, status badge, download action
- **Dashboard Stats:** Grid of stat cards (总供应商数, 待审核, 合同到期提醒)

### Status Indicators
- **Badges:** Rounded badges for supplier status (待审核, 已通过, 已拒绝)
- **Contract Status:** 生效中, 即将到期, 已过期 with appropriate visual weight
- **Progress:** Linear progress bars for approval workflows

### Modals & Overlays
- **Confirmation Dialogs:** For delete/reject actions
- **Detail Drawer:** Slide-in panel from right for quick supplier/contract preview
- **Image Lightbox:** For viewing uploaded qualification documents

### Buttons
- **Primary:** Solid background for main actions (提交, 保存, 批准)
- **Secondary:** Border style for cancel/back actions
- **Ghost:** Text-only for tertiary actions in tables
- **Icon Buttons:** For compact actions (edit, delete, download)

## Page Layouts

### Dashboard/Home
- Stats overview grid (4 columns on desktop, 2 on tablet, 1 on mobile)
- Recent suppliers table (5-10 rows)
- Contract expiry alerts section

### Supplier List
- Filter bar at top
- Data table with inline actions
- Pagination controls

### Supplier Detail
- Header section with name, status, primary actions
- Tabbed content: 基本信息, 联系人, 资质证明, 合同记录, 操作日志
- Each tab shows relevant data in cards/tables

### Contract Management
- Similar structure to supplier list
- Filter by supplier, status, date range
- Table showing key contract details

### Supplier Onboarding
- Centered form layout (max-w-2xl)
- Step indicator at top
- Form sections with clear labels
- Upload areas for documents
- Action buttons at bottom

## Animations
**Minimal Motion:**
- Table row hover: subtle background change
- Button hover: slight opacity/shadow change
- Modal/drawer enter/exit: smooth slide/fade (200ms)
- Loading states: subtle spinner, no skeleton screens unless long load times

## Images
**No hero images needed** - this is a functional dashboard application.
**Document previews:** Thumbnail previews for uploaded qualification certificates (PDF/image icons)
**Empty states:** Simple illustrations for empty tables (可用 Heroicons 图标 + 文字)

This design prioritizes clarity, efficiency, and professional presentation suitable for daily business operations.