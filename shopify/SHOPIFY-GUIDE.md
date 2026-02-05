# Shopify Integration Guide

## How to Use These Sections in Shopify

### Method 1: Create Custom Sections (Recommended)

1. **Go to your Shopify Admin**
   - Navigate to: `Online Store` → `Themes` → `Edit Code`

2. **Create Section Files**
   - In the `sections` folder, click "Add a new section"
   - Copy the content from each `.liquid` file

3. **Add to Your Page**
   - Go to: `Online Store` → `Themes` → `Customize`
   - Click "Add section" and select your custom sections

### Method 2: Create a Custom Page Template

1. **Create a new template**
   - Go to `Templates` folder → Add new template
   - Name it: `page.macbook.liquid`

2. **Add the full code**
   - Copy all HTML, CSS, and JS from `index.html`
   - Wrap in Liquid template tags

### Files Structure for Shopify

```
shopify/
├── sections/
│   ├── macbook-hero.liquid           (Hero section only)
│   └── macbook-all-sections.liquid   (All sections combined)
├── assets/
│   ├── macbook-landing.css           (All CSS styles)
│   └── macbook-landing.js            (All JavaScript)
└── SHOPIFY-GUIDE.md                  (This guide)
```

### Quick Setup (Recommended)

1. **Upload Assets**
   - Go to: `Online Store` → `Themes` → `Edit Code`
   - In the `assets` folder, click "Add a new asset"
   - Upload `macbook-landing.css` and `macbook-landing.js`

2. **Create Section**
   - In the `sections` folder, click "Add a new section"
   - Name it: `macbook-landing`
   - Copy the content from `macbook-all-sections.liquid`

3. **Add to Page**
   - Go to: `Online Store` → `Themes` → `Customize`
   - Click "Add section" and select "MacBook Landing Page"

### Quick Method: Single Page Implementation

If you want to add everything to a single page quickly:

1. **Create a new page in Shopify**
   - Go to: `Online Store` → `Pages` → `Add page`

2. **Click "Show HTML" in the editor**

3. **Paste the full HTML code** from `index.html`
   - Remove the `<html>`, `<head>`, `<body>` tags
   - Keep only the content inside `<body>`

4. **For CSS**, either:
   - Add to your theme's CSS file (`assets/theme.css.liquid`)
   - Or include inline with `<style>` tags

5. **For JavaScript**, either:
   - Add to your theme's JS file
   - Or include inline with `<script>` tags

### Important Notes for Shopify

1. **Video Hosting**
   - Upload videos to Shopify Files or use external URLs
   - Shopify Files: `Settings` → `Files` → Upload

2. **Image Hosting**
   - Upload images to Shopify Files
   - Use `{{ 'filename.jpg' | asset_url }}` for theme assets
   - Or `{{ 'filename.jpg' | file_url }}` for uploaded files

3. **Replace Apple CDN URLs**
   - For production, host your own assets
   - Demo/testing: Apple CDN URLs may work but could break

4. **Responsive Breakpoints**
   - The CSS uses: 1068px (tablet), 734px (mobile)
   - Adjust if needed for your theme

### Example: Converting an Image URL

**From (Apple CDN):**
```html
<img src="https://www.apple.com/v/macbook-pro/av/images/..." alt="">
```

**To (Shopify):**
```html
<img src="{{ 'macbook-hero.jpg' | asset_url }}" alt="">
```

Or with section settings:
```html
<img src="{{ section.settings.hero_image | img_url: 'master' }}" alt="">
```

### CSS Tips for Shopify

1. **Avoid conflicts** - Prefix your classes:
   ```css
   .macbook-hero { }
   .macbook-highlights { }
   ```

2. **Reset any theme styles** that might interfere:
   ```css
   .macbook-hero * {
     box-sizing: border-box;
     margin: 0;
     padding: 0;
   }
   ```

### Testing

1. Preview in theme editor before publishing
2. Test on mobile devices
3. Check video autoplay works (may need user interaction on mobile)
