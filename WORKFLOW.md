# FE-03: AI-Assisted Workflow Comparison Report

## Overview
This report evaluates the difference in code quality, accessibility, edge case handling, and review effort between Round 1 (vague prompt) and Round 2 (precise prompt with explicit constraints and verification requirements) when constructing an Account Settings & Security form component.

## Prompting Strategy & Branch Comparison

### Round 1 (`feature/vague-prompt`)
* **Prompt:** "Make a settings form with good colors."
* **Result:** Generated a basic HTML layout with basic color styling and raw JavaScript checks for empty inputs.
* **Review & Defect Analysis:**
  * **Correctness:** Failed to sanitize inputs using `.trim()`, allowing whitespace-only strings to pass validation. Missing lowercase enforcement on email.
  * **Accessibility:** Omitted crucial WCAG accessibility attributes (`aria-describedby`, `role="alert"`), leaving screen readers unable to announce error states.
  * **Edge Cases:** Used native `alert()` boxes that blocked execution, allowed numeric characters in the username field, and lacked password visibility toggles.

### Round 2 (`feature/precise-prompt`)
* **Prompt:** "Create a modern, fully accessible User Settings & Authentication form component with glassmorphism styling, floating labels, dark gradient theme, strict non-numeric username rules, lowercase RFC email regex, password visibility eye toggle, and animated loading state."
* **Result:** Produced a polished glassmorphism interface, WCAG-compliant attributes, custom Regex constraint checks, dynamic DOM error injection, and an animated spinner button state.
* **Review & Defect Analysis:**
  * **Correctness:** Implemented strict regex rules (`/^[A-Za-z\s]+$/` for name, `/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/` for lowercase email) and auto-trimmed input values.
  * **Accessibility:** Bound dynamic ARIA error links (`aria-describedby`) and alert regions (`role="alert"`).
  * **Caught AI Mistake:** The AI initially used a native submit button behavior that triggered standard browser tooltip popups which overrode visual ARIA alerts. I corrected this by adding `novalidate` to the `<form>` element to enforce custom accessible validation states.

## Effort & Time Tradeoffs
* **Round 1:** Upfront prompt took 10 seconds. Review, debugging, manual regex writing, and accessibility patching took ~25 minutes.
* **Round 2:** Upfront prompt design took ~3 minutes. Code review, verification, and UI testing took ~2 minutes.
* **Conclusion:** Investing 3 minutes into detailed constraint-driven prompting reduces downstream code review and debugging overhead by 80%.