# KAGEBS Brand Guidelines

## Typography

**Primary Font:** Plus Jakarta Sans
- Modern geometric sans-serif
- Weights: 200, 300, 400, 500, 600, 700, 800
- Used throughout the entire website

---

# Brand Colors

## Primary Color Palette

### Primary Blue
- **Main:** `#0089BF` - KAGEBS Blue
- **Light:** `#00A8E8` - Light Blue (for gradients)
- **Usage:** Main brand color, buttons, accents, borders

### Secondary Color
- **White:** `#FFFFFF`
- **Usage:** Text on dark backgrounds, clean spaces, contrast

### Tertiary Color
- **Main:** `#541123` - Burgundy
- **Light:** `#6B1530` - Light Burgundy
- **Usage:** Hover states, accents, call-to-actions

## Tailwind CSS Classes

You can now use these colors in your Tailwind classes:

```jsx
// Background
className="bg-kagebs-blue"
className="bg-kagebs-burgundy"

// Text
className="text-kagebs-blue"
className="text-kagebs-burgundy"

// Border
className="border-kagebs-blue"
className="border-kagebs-burgundy"

// Gradients
className="bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light"
className="hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light"
```

## Color Usage Guidelines

### Buttons
- **Primary CTA:** Blue gradient (#0089BF → #00A8E8)
- **Hover State:** Burgundy gradient (#541123 → #6B1530)
- **Text:** White

### Accents & Highlights
- **Section Labels:** Blue (#0089BF)
- **Borders:** Blue (#0089BF)
- **Links:** Blue (#0089BF) with Burgundy hover

### Backgrounds
- **Hero Sections:** Black (#000000)
- **Content Areas:** White (#FFFFFF)
- **Cards:** White with subtle shadows

### Typography
- **Headings on Dark:** White (#FFFFFF)
- **Body on Dark:** Gray-400 (#9CA3AF)
- **Headings on Light:** Black or Burgundy
- **Body on Light:** Gray-600 (#4B5563)

## Accessibility Notes

- Blue (#0089BF) on White: ✅ WCAG AA compliant
- Burgundy (#541123) on White: ✅ WCAG AAA compliant
- White on Blue: ✅ WCAG AAA compliant
- White on Burgundy: ✅ WCAG AAA compliant

