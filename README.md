# CARED — Dynamic Multi-Page Website

This is a **server-powered multi-page application (MPA)**. Each section is a separate HTML page rendered by Express; it is not a single-page application. Do not open `index.html` directly with a file preview or Live Server. Run the Node.js server and navigate between the individual URLs.

## Pages

- `/` — Home
- `/about` — About Us
- `/programmes` — Programmes & Sectors
- `/approach` — Our Approach
- `/stories` — Stories & Impact
- `/team` — Our Team
- `/partners` — Our Partners
- `/blog` — Blog & News
- `/get-involved` — Get Involved
- `/donate` — Donate
- `/contact` — Contact Us
- `/admin` — Admin Dashboard

## Run locally

1. Install Node.js 18 or later.
2. Open this `CARED-Website` folder in VS Code.
3. In the VS Code terminal run:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` to your MongoDB Atlas connection string, a long random `SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH` in the local `.env` file. Do not publish `.env` or share credentials in chat.
6. Create the password hash (use your own password of at least 12 characters):

   ```bash
   node scripts/hash-password.js "YOUR-STRONG-PASSWORD"
   ```

   Copy the generated hash into `ADMIN_PASSWORD_HASH` in `.env`.
7. Start the application:

   ```bash
   npm start
   ```

8. Open `http://localhost:3000/`. Use the navigation links to visit each separate page. Open `http://localhost:3000/admin` to sign in and manage Blog & News.

## Dynamic features

- Express serves each MPA page at its own URL.
- MongoDB stores published blog posts, contact/talent/donation enquiries, and admin sessions.
- Admin dashboard supports sign-in, creating/publishing posts, deleting posts, and viewing incoming enquiries.
- Blog & News and the home-page news preview load published content from `/api/blog`.
- Forms submit to the backend rather than relying on a static mail link.
- Photo motion, animated partner-logo cards, hover effects and scroll-reveal transitions are included. Visitors who enable reduced motion receive a reduced-motion experience.

## Important before launch

- MongoDB is **not pre-connected**. Database features become operational after the owner configures a valid Atlas URI and network access in `.env`.
- The Blog & News page is live as a database-powered section, but it will show an empty-state message until an administrator publishes the first real CARED article from `/admin`. No news stories have been fabricated.
- Donate currently collects donation/partnership enquiries; it does not process card or mobile-money payments.
- Add/confirm Kono district contact details and verify partner-logo permissions and partnership wording before public launch.
- This package is a development build, not a deployed public website. Configure HTTPS, a production session secret, production MongoDB access controls, CSRF protection and hosting environment variables before launch.
