# How to Add Your St Haroon Logo

## Step 1: Save the Logo Image
1. Right-click on the logo image you provided
2. Save it as `st-haroon-logo.png` 
3. Place it in the `st-haroon-school/public/images/` folder

## Step 2: Verify the Logo
The logo should be saved as:
```
st-haroon-school/public/images/st-haroon-logo.png
```

## Step 3: Test the Logo
1. Restart your development server: `npm run dev`
2. Visit http://localhost:3001
3. The logo should now appear in:
   - Header navigation
   - Footer
   - Login page
   - Registration page
   - All dashboard sidebars (Admin, Teacher, Student, Parent)

## Fallback Behavior
If the image file is not found, the system will automatically fall back to the BookOpen icon, so the site will continue to work even without the image file.

## Logo Specifications
- **Format**: PNG with transparent background (recommended)
- **Size**: 512x512px or similar square aspect ratio
- **File size**: Keep under 100KB for optimal loading

## Customization
You can customize the logo appearance by editing the `Logo` component in:
`src/components/ui/Logo.tsx`

The component supports:
- Different sizes: sm, md, lg, xl
- Show/hide text
- Light/dark variants
- Custom styling