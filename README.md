# Movie Night

## Description

Movie Night is a website that helps a group of people pick a movie that everyone will like. Each person in the group picks their favorite genre, the highest rating they are okay with, and how long they want the movie to be. Our app puts everyone's choices together, searches for movies using the TMDB API, and shows a match percentage for each movie. Each group gets saved so you can see what other groups picked recently.

## Target Browsers

Our website works on desktop browsers like Google Chrome, Firefox, Microsoft Edge, and Safari on Mac. It also works on phones using Safari on iPhone (iOS) and Chrome on Android.

## Developer Manual

The Developer Manual is in [docs/developermanual.md](docs/developermanual.md). It is also below:

---

# Developer Manual


## How to install your application and all dependencies


You need to have **Node.js** (version 22 or newer) installed. You also need a Supabase account and a TMDB API Read Access Token.

1. Clone the repository and install the dependencies:

```bash
git clone https://github.com/jasenso-pixel/FindYourMovie.git
cd FindYourMovie
npm install
```

2. In Supabase, go to the **SQL Editor** and run the code in `supabase/create_table.sql`. This makes the `movie_groups` table.

3. Make a file called `.env` in the main folder and add:

```
SUPABASE_URL=your-supabase-project-url
SUPABASE_KEY=your-supabase-anon-key
TMDB_TOKEN=your-tmdb-api-read-access-token
```

No need to push the `.env` file to github. It is already in `.gitignore`!

## How to run your application on a server


**If you want to run on your computer:** Run `npm start` in the terminal, then go to http://localhost:3000 in your browser.

**If you want to run on Vercel:** Import the github repository into Vercel. Go to **Settings → Environment Variables** and add the same three values from the `.env` file. Then deploy the project.

## How to run any tests you have written for your software


 - To test the app, go to the **Find A Movie** page, type a group name, add a person, fill out all the dropdowns, and click **Find the Best Movie**. 
 - Movie posters should show up in the slider, a chart should show the match percentages, and the group should show up under **Recent Movie Nights**. 
 - You can also check the `movie_groups` table in Supabase to see if the group was saved.

## The API for our server application and what they do


- **GET `/movies`**: Gets up to 10 movies from the TMDB API based on the group's genres, rating, and runtime.
- **GET `/groups`**: Gets the 5 most recent groups from the Supabase database.
- **POST `/groups`**: Saves a new group (group name, members, and top movie) to the Supabase database.
- **GET `/`**: Shows the home page.

Example: `/movies?genres=35|28&certification=PG-13&runtime=120`

## Expectations around known bugs and a road-map 

- Movies that don't have a US rating do not show up.

## Future Development

1. Add a button to remove a person from the group.
2. Show more movie details like the trailer and cast.
