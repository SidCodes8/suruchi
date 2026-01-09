# Palette's Journal

## 2024-05-22 - Accessibility Quick Wins
**Learning:** Adding a "Skip to Content" link is a high-impact, low-effort accessibility feature often missing in client-side routing apps. Sticky headers can complicate positioning, but `absolute` with high z-index works well.
**Action:** Always check for `main` content wrapper and skip links in layout components first.

## 2024-05-22 - Color Contrast Awareness
**Learning:** The brand color `floral-sage` (#8A9A5B) does not have sufficient contrast with white text for small fonts (Ratio ~3.0:1), failing WCAG AA.
**Action:** Use `floral-dark` (#2F4F4F) for text or backgrounds requiring high contrast with white.
