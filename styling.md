Here is the comprehensive design system, rebuilt from the ground up to match new specifications. It's designed to be flat, clean, and directly implementable with `gluestack-ui`.

---

# Bark App: Design System & Interface Guidelines (v2)

This document defines the visual identity for Bark App. Our design philosophy is a fusion of Material Design's intentionality and a modern, flat aesthetic. It is brought to life by a unique, nature-inspired color palette.

## 1. Color Palette

Our color system is the heart of our brand. The palette is designed for clarity, warmth, and a strong call to action.

| Role | Color Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Header / Nav** | Forest Green | `#2c6e49` | Primary headers, navigation bars, and active tab icons. |
| **Secondary Action**| Sage Green | `#4c956c` | Secondary buttons, informational highlights, success states. |
| **Primary CTA** | Burnt Orange | `#d68c45` | The main call-to-action button ("Bark!", "Login"). |
| **Accent / Urgent** | Peach | `#ffc9b9` | Notification badges, highlights, or subtle accent backgrounds. |
| **Background** | Cream | `#fefee3` | The default background for all screens. |
| **Surface** | White | `#ffffff` | Card backgrounds, modals, and sheets. |
| **Text (Primary)** | Dark Charcoal | `#2f2f2f` | Main headings and body text. |
| **Text (Secondary)**| Medium Gray | `#757575` | Subtitles, disabled text, and placeholders. |
| **Border / Divider**| Light Gray | `#e0e0e0` | Subtle borders on cards and inputs, dividers. |

### Implementation with `gluestack-ui`

To use this palette, you must extend the default theme. In your `gluestack-ui.config.ts` file, add these colors:

```typescript
// in your gluestack-ui.config.ts

import { createConfig } from '@gluestack-ui/themed';

export const config = createConfig({
  // ... other config properties
  tokens: {
    colors: {
      // Add our custom palette
      forestGreen: '#2c6e49',
      sageGreen: '#4c956c',
      burntOrange: '#d68c45',
      peach: '#ffc9b9',
      cream: '#fefee3',

      // Map them to gluestack's semantic tokens
      primary500: '$forestGreen', // Headers & Nav
      secondary500: '$sageGreen',  // Secondary buttons
      warning500: '$burntOrange', // Main CTA button
      accent500: '$peach',      // Badges
      
      // Define backgrounds
      backgroundLight0: '$cream',  // Main app background
      backgroundLight100: '$white', // Card background

      // Define text and border colors for readability
      textDark900: '#2f2f2f',
      textDark600: '#757575',
      borderLight300: '#e0e0e0',
    },
    // ... other tokens like spacing, etc.
  },
});
```

## 2. Typography

We use a clean, sans-serif font (the system default for iOS/Android) with a strong hierarchy.

| Style Name | Component & Props | Usage Example |
| :--- | :--- | :--- |
| **Screen Title** | `<Heading size="2xl" color="$textDark900">` | Main title on a screen. |
| **Section Head** | `<Heading size="xl" color="$textDark900">` | Major section titles within a page. |
| **Card Title** | `<Heading size="lg" fontWeight="$medium" color="$textDark900">`| Titles inside cards or lists. |
| **Body (Default)**| `<Text size="md" color="$textDark900">` | Standard paragraph text. |
| **Subhead** | `<Text size="sm" color="$textDark600">` | Captions, details, secondary info. |
| **Button Text** | `<ButtonText size="md" fontWeight="$semibold">` | Text inside all buttons. |

## 3. Spacing & Layout (8dp Grid)

We follow Material Design's 8dp grid system for consistent and rhythmic layouts. Use `gluestack-ui` spacing tokens.

*   **Containers:** Use `<Box>`, `<VStack>`, and `<HStack>`.
*   **Page Padding:** All screens should have root-level padding. `<Box flex={1} p="$lg" bg="$cream">`
*   **Gaps:** Use the `space` prop in `<VStack>` and `<HStack>` for consistent spacing between elements.

| Size | Gluestack Token | Pixels | Usage |
| :--- | :--- | :--- | :--- |
| X-Small | `$sm` | 4px | Gap between an icon and its text. |
| **Base** | `$md` | **8px** | Small gaps, corner radius. |
| **Medium**| `$lg` | **16px**| Standard padding inside components, gaps between items. |
| **Large** | `$xl` | **24px**| Gaps between major UI sections (e.g., between two cards). |

## 4. Core Components (Flat Design)

Our components are **flat**. This means no shadows, no gradients, and clean, sharp lines. Separation is achieved with solid color and borders.

### Button

*   **Primary CTA ("Bark!"):** A solid, high-emphasis button.
    *   `<Button bg="$burntOrange" size="lg" borderRadius="$sm">`
*   **Secondary:** For less critical, positive actions.
    *   `<Button bg="$sageGreen" size="lg" borderRadius="$sm">`
*   **Tertiary / Link:** For low-emphasis actions, like "Cancel".
    *   `<Button variant="link" action="primary">` (will use `primary500` / Forest Green color)

### Card

Cards are our primary content surface. They are flat and clean.

*   **Implementation:** `<Box>`
*   **Styling:**
    *   `bg="$white"`
    *   `borderRadius="$md"` (A subtle 8px radius)
    *   `borderWidth="$1"`
    *   `borderColor="$borderLight300"`
    *   `p="$lg"` (16px internal padding)
    *   **NO SHADOW.**

**Example:**
```jsx
<Box bg="$white" borderRadius="$md" borderWidth="$1" borderColor="$borderLight300" p="$lg">
  <Heading size="lg">Dog Park Meetup</Heading>
  <Text size="md" mt="$sm">Join us at 5 PM!</Text>
</Box>
```

### Input Field

Text fields should be clear and simple.

*   **Implementation:** `<Input>` component.
*   **Styling:** Use the `outline` variant but flatten its appearance.
    *   `variant="outline"`
    *   `size="lg"`
    *   `borderRadius="$sm"`
    *   The focus ring should use our `sageGreen` color for a non-intrusive highlight.

### Navigation Bar / Header

The header provides context and navigation.

*   **Implementation:** A `<Box>` at the top of the screen.
*   **Styling:**
    *   `bg="$forestGreen"`
    *   Holds a `<Heading>` component with `color="$white"` for the title.
    *   Icons should also be `$white`.