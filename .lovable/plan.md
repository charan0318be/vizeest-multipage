

# Four Changes Across FAQ, AIIR Fusion, About, and Pricing Pages

## 1. FAQ Page — Remove images, keep Q&A only
Rewrite `src/pages/platform/FAQPage.tsx` to use an accordion-style layout (like the homepage FAQ section) instead of the current two-column layout with image placeholders. Each FAQ becomes a simple question/answer in an `Accordion` component. Remove the `GlassCard` visuals entirely.

## 2. AIIR Fusion Page — Add visual components
Update `src/pages/platform/AIIRFusion.tsx` to import and use the existing visual component library. Add a `heroVisual` and `visualComponent` for each of the 4 sections:
- **Hero**: `WorkflowPipeline` — shows the fusion engine concept
- **Section 1 (Core Principle)**: `SyncedViews` — interpretation + detection working together
- **Section 2 (How It Works)**: `WorkflowPipeline` — multi-stage pipeline
- **Section 3 (Domain Specificity)**: `DrawingView` + `Model3DView` — steel-specific interpretation
- **Section 4 (Why It Matters)**: `AuditTrail` — confidence scoring and traceability

## 3. About Page — Replace placeholders with visuals
Update `src/pages/company/About.tsx` to replace all 4 text placeholder `GlassCard` components with actual visual illustrations:
- **Brand Story hero card**: `SyncedViews` — unified platform concept
- **Who We Are**: `DashboardMock` — platform overview
- **Why We Built It**: `BeforeAfterView` — before/after estimation workflow
- **What We Believe**: `Model3DView` — estimator-first 3D confidence view

## 4. Pricing Page — Remove Feature Flag column
In `src/pages/Pricing.tsx`:
- Remove the `flag` property from `featureCategories` data
- Remove the "Feature Flag" `<th>` header column (line 258)
- Remove the `<td>` that renders `feat.flag` in mono font (line 275)
- This makes the table show: Category | Description | Community | Extended | Pro | Enterprise

## Files Modified
- `src/pages/platform/FAQPage.tsx` — rewrite to accordion Q&A format
- `src/pages/platform/AIIRFusion.tsx` — add visual components
- `src/pages/company/About.tsx` — replace placeholder cards with visuals
- `src/pages/Pricing.tsx` — remove Feature Flag column

