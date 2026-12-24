# Kalyan Communication website

One-page website for Kalyan Communication, established in 2000.
Plain HTML, CSS and JavaScript, with no build step. GitHub Pages serves `main` at www.kalyancommunication.com.

- `index.html`: page content in English, and the shop illustration
- `i18n.js`: the same text in Hindi and Marathi (keys match the `data-i` attributes)
- `policies.js`: the six policies in all three languages
- `details.js`: the information shown when a visitor opens a service, in all three languages
- `styles.css`: colours, fonts and layout (main colours are at the top)
- `script.js`: language switch, WhatsApp links, service and policy window and login window (visual only, nothing is stored or sent)
- `enquiry/Code.gs`: Google Apps Script that saves form enquiries in a Google Sheet and emails them. Its web app address goes in `ENQUIRY_URL` in `script.js`
- `fonts/`: Baloo 2 and Mukta, self-hosted under the SIL Open Font License
- `share.jpg`: picture shown when the link is shared

When you change text, change all three languages. Add `?lang=hi`, `?lang=mr` or `?lang=en` to a link to open that language.

Not yet provided, so not shown: Grievance Officer's name and exact refund periods.

The Devices group is hidden for now. To show it again, remove `hidden` in the two places marked in `index.html`.
