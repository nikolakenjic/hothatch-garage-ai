# HotHatch Garage AI design system

The app uses shared Tailwind theme values in [globals.css](../client/app/globals.css). Both themes use blue for primary actions, brand emphasis and informational labels. Use the light and dark values provided by the theme so a component keeps the same meaning when the user switches themes.

| Decision | Use |
| --- | --- |
| Page background | `bg-background` and `text-foreground` |
| Cards and dialogs | `GlassPanel` with `solid` for content, `elevated` for emphasis and `glass` where the background should show through |
| Page width and spacing | `PageContainer` with `page-content`, `content-stack` or `section-stack` as needed |
| Typography | Space Grotesk for headings and Geist for body text. Use `hero-title`, `page-title`, `section-title` and `card-title` to establish hierarchy. |
| Actions | Use the default `Button` for the primary action, `outline` for secondary actions and `destructive` for irreversible actions. |
| Keyboard focus | `Button`, `Input` and `SelectTrigger` share `keyboard-focus`. Its outline also works on custom controls. An invalid field uses the error color when focused. |
| Empty and failed views | Reuse `EmptyState` and `ErrorState`. Offer the relevant action when the user can continue or retry. |

Use [Badge](../client/components/ui/badge.tsx) for short labels such as a modification status or the type of AI advice. Use `primary` for planned work and AI types, `ordered` for orders, `installed` for completed installations and `neutral` for categories or removed items. Keep the visible label so people can identify a status without relying on color.

When reviewing a screen, switch between light and dark theme, check it at a narrow width and tab through its main actions. Confirm that labels remain legible and that the focus outline stays visible next to adjacent controls. Check empty, pending and error states on any flows the change touches.
