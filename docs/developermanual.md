For developers taking over Movie Night. Assumes general web development knowledge.
 
**Stack:** HTML/CSS/JS front end (`public/`) → Express server (`index.js`) → Supabase database + TMDB API. Hosted on Vercel.

**Front-end libraries:** SweetAlert2 (popups) and Chart.js (match % chart), loaded from a CDN in `movies.html`.

## Installation
 
Requires **Node.js+**, a Supabase account, and a TMDB API Read Access Token.

```bash
git clonehttps://github.com/jasenso-pixel/FindYourMovie.git
cd FindYourMovie
npm install
```