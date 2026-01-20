# QR Code Share App

A React + Vite app to generate a QR code that redirects users to the appropriate app store based on their device (Android/iOS). Supports sharing the QR link via WhatsApp, Email, Web Share API, and downloading the QR as PNG.

## Features

- Generate QR code for a device-aware redirect URL
- Detect Android/iOS and redirect to:
  - Android: https://play.google.com/store/apps/details?id=com.roche.mobileverification.roche
  - iOS: https://apps.apple.com/in/app/mobile-verification-roche/id1248444488
- Share via WhatsApp and Email
- Web Share API support where available
- Copy link to clipboard
- Download QR as PNG

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Usage

1. Open the app in your browser (dev: http://localhost:5173).
2. On the home page, you can edit the title and confirm the store URLs.
3. The QR code encodes a `/redirect` link with the store URLs embedded.
4. Use the provided buttons to:
   - Share on WhatsApp
   - Share via Email
   - Use the Web Share API (on supported devices)
   - Copy the link
   - Download the QR as a PNG image
5. When the QR is scanned, the redirect page detects the device and opens the corresponding store link. Desktop users will see both links to choose from.

## Notes

- If you deploy behind a custom domain, the QR link will use that domain automatically (it is built from `window.location.origin`).
- You can change the target store URLs directly from the inputs on the home page.
