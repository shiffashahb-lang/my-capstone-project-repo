# Project AI Workflow & Code Rules

## Concrete Form Rules

1. **Form Validation Strategy:** Always append `novalidate` to `<form>` tags and implement custom JavaScript validation paired with `aria-describedby` and `role="alert"` for WCAG accessibility compliance.
2. **Input Sanitization:** All text input values must be sanitized with `.trim()` before running Regex checks or state submission to prevent whitespace-only bypasses.
3. **Specific Format Constraints:** User display names must enforce alphabetic-only strings (`/^[A-Za-z\s]+$/`), and email fields must enforce strict lowercase normalization (`.toLowerCase()`).