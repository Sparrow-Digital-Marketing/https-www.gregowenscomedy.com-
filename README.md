# Greg Owens Comedy

Next.js App Router / React / TypeScript recreation of the supplied homepage layout. Built with responsive styles, supplied artwork, local Poppins fonts, keyboard focus styles, and a homepage-linked logo.

## Development

Node 24 and npm. Run `npm ci`, then `npm run dev`. `npm run build`, `npm run lint`, and `npm run typecheck` verify the project.

## Assets

`assets/*.b64` contains optimized supplied artwork and the Poppins fonts in portable base64 text. `npm ci` materializes these files in `public/images` through the postinstall script. This keeps all deployment assets in version control. Original high-resolution artwork remains with the client.

## Review notes

- Dates, venues, addresses, and biography follow the supplied layout. Dates have no supplied year. Confirm actual dates and direct ticket links before launch; ticket buttons currently open Greg’s existing shows page.
- Contact and booking open the existing site’s contact form. Merchandise opens the existing store. Social links and three YouTube videos come from the existing site.
- TikTok is a profile card linked to the verified account, rather than a fabricated live feed.
- Four policy test pages are available. Approved legal copy has not been supplied, so each clearly identifies itself as a review placeholder.
- Search indexing is disabled for this review build. No client domain was changed.

## Manual checks

Check desktop, tablet, and mobile layouts; Show Dates and navigation anchors; homepage-linked logos; external links opening in new tabs; all three video players; four policy pages; and keyboard focus visibility.
