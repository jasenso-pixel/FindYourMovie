# Movie Night 
## Description
 
Movie Night helps groups of people pick a movie everyone will enjoy. Each person chooses a favorite genre, highest rating, and maximum runtime. The app combines everyone's choices, searches The Movie Database (TMDB), and ranks movies by a group **match percentage**. Each movie night is saved so users can see what other groups recently picked.

## Target Browsers
 
- **Desktop:** latest Chrome, Firefox, Edge, and Safari (macOS)
- **Mobile:** Safari on iOS 16+ and Chrome on Android 12+
 
## Developer Manual
 
See [docs/DeveloperManual.md](docs/developermanual.md) (also included below).
---

# Developer Manual

For developers taking over Movie Night. Assumes general web development knowledge.
 
**Stack:** HTML/CSS/JS front end (`public/`) → Express server (`index.js`) → Supabase database + TMDB API. Hosted on Vercel.

**Front-end libraries:** SweetAlert2 (popups) and Chart.js (match % chart), loaded from a CDN in `movies.html`.

## Installation
 
Requires **Node.js 22+**, a Supabase account, and a TMDB API Read Access Token.

```bash
git clone https://github.com/jasenso-pixel/FindYourMovie.git
cd FindYourMovie
npm install
```