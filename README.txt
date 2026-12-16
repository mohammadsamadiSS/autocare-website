AUTOCARE - Front-end template
==============================

Project structure
-----------------
index.html
css/style.css
js/script.js
assets/images/


Navigation structure
--------------------
The template intentionally uses a single-page layout. The navigation items
(Home, Services, About, Projects, Contact) link to sections inside index.html.
Separate HTML pages are not required for this business landing-page demo; keeping
the key information on one page makes the visitor journey shorter and simpler.

Run locally
-----------
Open index.html in a modern browser. No build process or backend is required
for the visual demo.

Before delivering to a real business
------------------------------------
1. Replace the demo phone number and address in index.html.
2. Replace the remote/sample images with images approved by the business.
3. Review all service descriptions and update them to match the actual shop.
4. Open js/script.js and set BUSINESS_PHONE to the shop's phone number in
   international format, digits only. For Iran, use 98 followed by the number
   without its initial 0, for example: 98912XXXXXXX.
5. Test the form on a real mobile phone. It opens the phone's SMS app with a
   prepared message. The visitor must review and tap Send themselves.
6. Remove or replace sample project images/text that do not represent the
   business's actual work.

Technical scope
---------------
This is a static front-end website. It does not include a database, admin panel,
server-side form processing, appointment management, or automatic message
 delivery/storage. Those features require a backend or a third-party service.

The contact form validates the visitor's input and opens the device's SMS
composer with the business number and a prefilled message. The website cannot
send the SMS silently; the visitor must confirm sending in their messaging app.
SMS links are intended for devices with a configured SMS application. Desktop
browsers may not have an SMS handler.
