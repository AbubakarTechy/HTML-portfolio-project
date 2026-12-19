# Performance Checklist

## Images
- Resize images to the dimensions at which they are displayed.
- Prefer modern formats such as WebP or AVIF when browser support and workflow allow.
- Include width and height attributes to reduce layout shifts.
- Lazy-load below-the-fold images; keep the primary hero image eager when appropriate.

## HTML and CSS
- Keep markup semantic and avoid unnecessary wrapper elements.
- Remove unused styles and duplicate declarations.
- Load only the assets required by the page.
- Avoid large render-blocking resources.

## Validation
- Test on a throttled mobile connection.
- Check layout stability while images load.
- Record Lighthouse results before and after substantial changes.
