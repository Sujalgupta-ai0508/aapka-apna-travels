# API integration register

| Domain | Candidate provider | Status |
|---|---|---|
| Flights | Amadeus / Duffel / Travelport | Adapter and credentials required |
| Hotels | Hotelbeds / Expedia Rapid / RateHawk | Adapter and commercial approval required |
| Payments | Razorpay / Cashfree | Server-side order, signature verification and webhook required |
| AI | OpenAI API | Server-side assistant and controlled tools required |
| WhatsApp | Meta WhatsApp Cloud API | Business setup, templates and opt-in required |
| Maps | Google Maps Platform | Key, billing and restrictions required |
| Email | Resend or equivalent | Domain verification required |
| SMS/OTP | Approved SMS provider | DLT/template compliance where applicable |

Never mark an integration live solely because an environment variable exists. Verify an authenticated provider request and complete a sandbox booking/payment test, then separately confirm production permissions.
