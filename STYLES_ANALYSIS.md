# Project Styles Analysis

## Overview
This Next.js project uses a combination of **Tailwind CSS v4** and **custom CSS** for styling.

---

## 1. Tailwind CSS Configuration

### Custom Colors (tailwind.config.js)
- **Primary Colors:**
  - `primary`: `#ef4056` (main red)
  - `primary-dark`: `#c13446` (dark red)
  - `secondary`: `#008eb2` (blue for links and status)

- **Surface Colors:**
  - `surface-100`: `#f0f0f1` (light gray background)
  - `surface-200`: `#e1e2e4` (medium gray)

### Custom Shadows
- `ob-card`: Card shadow with subtle elevation
  ```css
  box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)
  ```

### Tailwind Utility Classes Used
- `flex` - Flexbox layout
- `min-h-screen` - Minimum height
- `flex-col` - Column direction
- `items-center` - Center alignment
- `justify-between` - Space between
- `gap-2` - Gap spacing

---

## 2. Global CSS Variables (globals.css)

### CSS Custom Properties
```css
--background: #ffffff (light) / #0a0a0a (dark)
--foreground: #191919 (light) / #ededed (dark)
--primary: rgb(20, 110, 80)
--secondary: rgb(20, 80, 110)
```

### Theme Integration
- `--color-background`: Maps to `--background`
- `--color-foreground`: Maps to `--foreground`
- `--font-sans`: Geist Sans font
- `--font-mono`: Geist Mono font

---

## 3. Custom CSS Classes

### Typography Classes
- **`.farsi`** - RTL direction, font-weight 200
- **`.farsi.modern`** - Uses Vazir font family
- **`.black`** - Black color, bold font-weight
- **`.italic`** - Italic text style
- **`.warn`** - Warning color: `rgb(255, 125, 125)`

### Layout Classes
- **`.item`** - Block display, white background, gray text, 5px padding
- **`.item-list`** - Used with Tailwind flex utilities (no explicit definition, relies on Tailwind)
- **`.item-title`** - ⚠️ **USED BUT NOT DEFINED** - Referenced in `category.tsx` but missing from globals.css
- **`.item-image`** - Full width image with calculated height
- **`.info`** - ⚠️ **USED BUT NOT DEFINED** - Referenced in `storage/[itemId]/page.tsx` but missing from globals.css

### Form Classes
- **`.white-input`** - White background, black text for inputs

### Utility Classes
- **`.quote`** - Block display, border, padding, medium font size
- **`.blackbg`** - Black background (#000)

---

## 4. Element-Specific Styles

### HTML Elements
- **`body`**: Monospace font, CSS variable colors, smooth transitions
- **`header, footer`**: Primary color background, bold font, responsive padding
- **`h1`**: Extra extra large font size
- **`h2, footer`**: Extra large font size
- **`h3`**: Large font size
- **`li`**: 3px margin and padding
- **`section`**: Responsive padding `calc(2px + 1.5%)`
- **`section a`**: Cyan color (#00ffff), hover: #00b2b2
- **`form`**: 10px padding
- **`form *`**: 8px padding
- **`form button`**: Cursor pointer, cyan colors, hover effects
- **`select`**: 100% width

---

## 5. Dark Mode Support
- Automatic dark mode via `prefers-color-scheme` media query
- Background: `#0a0a0a` (dark)
- Foreground: `#ededed` (light)

---

## 6. Style Usage by Component

### Components Using Tailwind Classes
- `layout.tsx`: `flex min-h-screen flex-col items-center justify-between`
- `categories/page.tsx`: `item-list flex justify-between gap-2 flex-col`
- `search/page.tsx`: `item-list flex justify-between gap-2 flex-col`

### Components Using Custom CSS Classes
- `categories/category.tsx`: `item`, `item-title`, `black`, `item-image`, `italic`
- `search/search-components.tsx`: `item`
- `search/page.tsx`: `white-input`
- `storage/[itemId]/page.tsx`: `info`
- `footer.tsx`: `quote`, `warn`, `blackbg`

---

## 7. Style Patterns Identified

### Color Scheme
- **Primary**: Red (#ef4056) and Green (rgb(20, 110, 80))
- **Secondary**: Blue (#008eb2) and Blue (rgb(20, 80, 110))
- **Accents**: Cyan (#00ffff) for links
- **Neutrals**: Gray scale for surfaces

### Typography
- Default: Monospace font
- Persian/Farsi: Vazir font (when `.modern` is applied)
- Font sizes: xx-large, x-large, large, medium

### Spacing
- Responsive padding: `calc(2px + 1.5%)`
- Consistent margins: 2-8px range
- Gap utilities: Tailwind `gap-2`

### Component Patterns
- **Items**: White background cards with gray text
- **Forms**: Consistent 8px padding on all children
- **Links**: Cyan color with darker hover state

---

## 8. Recommendations

### Potential Improvements
1. **Consolidate Color System**: Merge duplicate color definitions (primary/secondary appear in both Tailwind config and CSS variables)
2. **Create Tailwind Classes**: Convert custom CSS classes (`.item`, `.quote`, etc.) to Tailwind utilities or components
3. **⚠️ Add Missing Styles**: Classes `.info` and `.item-title` are referenced in components but **NOT DEFINED** in globals.css - these need to be added
4. **RTL Support**: The `.farsi` class suggests RTL support - ensure consistent implementation
5. **Responsive Design**: Consider adding responsive breakpoints for better mobile experience

### New Style Opportunities
- Card components using `ob-card` shadow
- Button variants using primary/secondary colors
- Surface backgrounds using `surface-100`/`surface-200`
- Consistent spacing system using Tailwind spacing scale

