# અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ — Landing Page

## Included
- React + Vite responsive Gujarati sales landing page
- 11 supplied WebP image assets in `public/image/`
- SuperProfile checkout link configured
- Meta Pixel ID configured; PageView and InitiateCheckout events included
- `noindex,nofollow` enabled for paid-ads landing page

## Run locally
```bash
npm install
npm run dev
```
## Build
```bash
npm run build
```
Upload the complete project contents to the GitHub repository, connect the repository to your hosting/deployment provider, and point `ankshastra.rkdigital.store` to that deployment.

## Important tracking note
The page tracks PageView and InitiateCheckout. Purchase is intentionally not fired on the checkout button click. Configure Purchase only on a verified successful-payment/thank-you event supported by SuperProfile, otherwise purchase reporting may be inaccurate.

## Offer content
Main ebook: અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ — ₹199.
Bonus: જ્યોતિષ જ્ઞાન. The ₹499 figure is presented as the stated reference value, not a guaranteed market valuation.
