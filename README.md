# Dusk Frame Market

A Vite + React digital storefront for selling downloadable frame products. Customers can choose a digital frame pack, enter checkout details, and see the download link that would be emailed after payment.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`
3. Build for production:
   `npm run build`

## Going Live

The current checkout is a front-end demo. To accept real payments and send real download emails, connect the checkout button to a payment provider such as Stripe Checkout or PayPal, then trigger an email service such as SendGrid, Resend, Mailgun, or your ecommerce backend after successful payment.
