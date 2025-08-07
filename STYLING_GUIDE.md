# BarkApp Styling Guide

This guide explains how to use BarkApp's styling system to create consistent, beautiful screens.

## Quick Start

1. Import the styling system:
```typescript
import { colors, typography, spacing, layouts, globalStyles } from '../constants/AppStyles';
```

2. Use the predefined styles in your components:
```typescript
export default function MyScreen() {
  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.headerTitle}>Screen Title</Text>
      </View>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.title}>Card Title</Text>
        <Text style={globalStyles.bodyText}>Some content here</Text>
      </View>

      <TouchableOpacity style={globalStyles.buttonPrimary}>
        <Text style={globalStyles.buttonText}>Click Me</Text>
      </TouchableOpacity>
    </View>
  );
}
```

## Style System Components

### 1. Layouts
Pre-defined layout patterns for common screen structures:
```typescript
layouts.screenBase        // Basic full-screen layout
layouts.screenWithPadding // Full-screen with padding
layouts.screenScroll      // Scrollable screen
layouts.row              // Row layout with centered items
layouts.rowSpaceBetween  // Row with space between items
layouts.rowCenter        // Centered row
layouts.column           // Column layout
layouts.columnCenter     // Centered column
layouts.center          // Center both horizontally and vertically
```

### 2. Cards
Card variations for different content types:
```typescript
globalStyles.card           // Basic card
globalStyles.cardRow       // Horizontal card layout
globalStyles.cardHighlight // Highlighted card with colored border
```

### 3. Typography
Consistent text styles:
```typescript
globalStyles.title     // Screen titles
globalStyles.heading   // Section headings
globalStyles.bodyText  // Regular text
globalStyles.subText   // Secondary text
```

### 4. Buttons
Button variations:
```typescript
globalStyles.buttonPrimary   // Main CTA button
globalStyles.buttonSecondary // Secondary action button
globalStyles.buttonText      // Button text styling
```

### 5. Lists
List item styles:
```typescript
globalStyles.listItem           // Basic list item
globalStyles.listItemWithAvatar // List item with avatar
globalStyles.listItemWithIcon   // List item with icon
```

### 6. Forms
Form-related styles:
```typescript
globalStyles.input      // Text input
globalStyles.formGroup  // Form field group
globalStyles.formLabel  // Input labels
globalStyles.formError  // Error messages
```

### 7. Common UI Elements
Other frequently used UI elements:
```typescript
globalStyles.avatar       // User avatar
globalStyles.avatarLarge // Large avatar
globalStyles.badge       // Notification badge
globalStyles.searchBar   // Search input
```

## Colors

Use the predefined color palette for consistency:
```typescript
colors.forestGreen   // Primary color for headers/nav
colors.sageGreen    // Secondary actions
colors.burntOrange  // Primary CTA
colors.peach        // Accents/urgent items
colors.cream        // Background
colors.white        // Surface
colors.darkCharcoal // Primary text
colors.mediumGray   // Secondary text
colors.lightGray    // Borders/dividers
```

## Spacing

Use the 8dp grid system:
```typescript
spacing.xs  // 4px
spacing.sm  // 8px
spacing.md  // 16px
spacing.lg  // 24px
spacing.xl  // 32px
spacing.xxl // 40px
```

## Creating New Screens

When creating a new screen:

1. Start with a basic layout:
```typescript
<View style={globalStyles.container}>
  <View style={globalStyles.header}>
    <Text style={globalStyles.headerTitle}>Screen Title</Text>
  </View>
  {/* Screen content */}
</View>
```

2. Add content using predefined components:
   - Use cards for content containers
   - Use proper typography hierarchy
   - Follow the spacing system
   - Use the color palette

3. For custom styles, extend the global styles:
```typescript
const styles = StyleSheet.create({
  customContainer: {
    ...globalStyles.container,
    // Add your custom styles
  },
});
```

## Best Practices

1. Always use the predefined colors, spacing, and typography
2. Maintain consistent padding and margins using the spacing system
3. Use the layout patterns for common screen structures
4. Follow the typography hierarchy
5. Use proper component variations for different use cases
