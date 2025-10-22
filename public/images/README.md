# Logo Images

## St Haroon Logo
Please save the St Haroon Online School logo as:
- `st-haroon-logo.png` - Main logo (recommended: 512x512px or similar aspect ratio)
- `st-haroon-logo-white.png` - White version for dark backgrounds (optional)

The logo should be in PNG format with transparent background for best results.

## Current Logo Usage
The Logo component will automatically:
1. Try to load the image from `/images/st-haroon-logo.png`
2. Fallback to the BookOpen icon if the image is not found
3. Scale appropriately based on the size prop (sm, md, lg, xl)
4. Show/hide text based on the showText prop
5. Support light/dark variants