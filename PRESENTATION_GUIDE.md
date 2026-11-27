# Rajarshi Portfolio — 4-minute presentation guide

## Before class
- Replace `[Add ID]`, `[Add batch/section]`, and `[Add course teacher]` on slide 1.
- Confirm the email address and replace any project concept descriptions with verified details if available.
- Start the local website: `python3 -m http.server 5500` from this folder.
- Open `http://localhost:5500` in Chrome before presenting.

## Suggested timing (4 minutes maximum)
1. **Title + introduction (25 sec):** introduce the portfolio and its purpose.
2. **Structure (25 sec):** show Home, About, Skills, Projects, Experience and Contact.
3. **Technology (30 sec):** explain HTML5, CSS3 and JavaScript. Mention Firebase is optional for the static demo.
4. **Features (35 sec):** show navigation, skills, academic table, project cards, images and contact form.
5. **Code (35 sec):** explain data-driven project rendering and native form validation.
6. **Live demo (65 sec):** navigate sections, scroll to projects, show table and test the empty required contact fields.
7. **Challenges + future + conclusion (25 sec):** mention responsive layout, no-backend contact form, Firebase admin editing as a future extension.

## Demo sequence
- Open the home page and point out the sticky navigation and hero.
- Click About and show the academic profile.
- Click Projects and explain the project concepts.
- Scroll to Website Map / Technology and Code Notes.
- Go to Contact, click Submit with empty fields to show browser validation.
- Resize the browser to show the responsive layout.

## Possible Q&A
**Q: Why use HTML, CSS and JavaScript?**
A: HTML provides semantic structure, CSS controls layout and responsiveness, and JavaScript renders repeated project content and handles form interaction.

**Q: Does the contact form save messages to a database?**
A: No. In this static version it uses `mailto:` to open the visitor's email application. A backend or form service can be added later.

**Q: Does the admin panel work without Firebase?**
A: The public portfolio works without Firebase. Secure admin login and cloud updates require Firebase Authentication, Firestore and Storage.

**Q: How is the site responsive?**
A: CSS media queries change the navigation, grids, cards and form layout for smaller screens.

**Q: Are all listed projects completed?**
A: The entries marked concept study are illustrative concepts and should not be presented as completed systems unless implementation evidence is added.
