let personCount = 0;
let chart;
let swiper;

function addPerson() {
    personCount++;

    const groupMembers = document.getElementById("groupMembers");
    const person = document.createElement("div");
    person.className = "person-row";

    person.innerHTML = `
        <label>Person ${personCount}:</label>
        (<input type="text" class="person-name" placeholder="Name">):
        
        <select class="genre">
            <option value="">Genre</option>
            <option value="28">Action</option>
            <option value="35">Comedy</option>
            <option value="18">Drama</option>
            <option value="27">Horror</option>
            <option value="10749">Romance</option>
            <option value="53">Thriller</option>
            <option value="16">Animation</option>
            <option value="878">Science Fiction</option>
            <option value="9648">Mystery</option>
        </select>

        <select class="rating">
            <option value="">Rating</option>
            <option value="G">G</option>
            <option value="PG">PG</option>
            <option value="PG-13">PG-13</option>
            <option value="R">R</option>
        </select>

        <select class="runtime">
            <option value="">Runtime</option>
            <option value="60">1 Hour</option>
            <option value="90">1.5 Hours</option>
            <option value="120">2 Hours</option>
            <option value="150">2.5 Hours</option>
            <option value="180">3 Hours</option>
        </select>

        <button onclick="this.parentElement.remove()">✕</button>
        `;

        groupMembers.appendChild(person);
}

async function findMovies() {
    const groupName = document.getElementById("groupName").value;

    if (groupName.trim() == "") {
        alert("Enter a group name.");
        return;
    }

    const people = document.querySelectorAll(".person-row");

    if (people.length == 0) {
        alert("Add at least one person to the list.");
        return;
    }
    const preferences = [];

    for (let i = 0; i < people.length; i++) {
        const name = people[i].querySelector(".person-name").value;
        const genre = people[i].querySelector(".genre").value;
        const rating = people[i].querySelector(".rating").value;
        const runtime = people[i].querySelector(".runtime").value;
    

    if (name.trim() == "" || genre == "" || rating == "" || runtime == "") {
        alert("Complete all preferences for Person " + (i + 1));
    return;
}

    preferences.push({
        name: name, genre: genre, rating: rating, runtime: Number(runtime)
    });
}
    // 1. Combine the group's preferences
    let genres = [];
    let rating = "R";
    let runtime = 180;
    const ratingOrder = ["G", "PG", "PG-13", "R"];

    for (let i = 0; i < preferences.length; i++) {
        if (!genres.includes(preferences[i].genre)) {
            genres.push(preferences[i].genre);
        }
        if (ratingOrder.indexOf(preferences[i].rating) < ratingOrder.indexOf(rating)) {
            rating = preferences[i].rating;
        }
        if (preferences[i].runtime < runtime) {
            runtime = preferences[i].runtime;
        }
    }

    // 2. Get movies from our server (which asks TMDB)
    const response = await fetch("/movies?genres=" + genres.join("|") + "&certification=" + rating + "&runtime=" + runtime);
    const movies = await response.json();

    // 3. Give each movie a match %
    for (let i = 0; i < movies.length; i++) {
        let fans = 0;
        for (let j = 0; j < preferences.length; j++) {
            if (movies[i].genreIds.includes(Number(preferences[j].genre))) {
                fans++;
            }
        }
        movies[i].match = Math.round(fans / preferences.length * 100);
    }
    movies.sort(function (a, b) {
        return b.match - a.match;
    });

    // 4. Show posters in the slider (Swiper)
    const results = document.getElementById("movieResults");
    results.innerHTML = "";
    for (let i = 0; i < movies.length; i++) {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        const img = document.createElement("img");
        img.src = movies[i].poster;
        const text = document.createElement("p");
        text.textContent = movies[i].title + " - " + movies[i].match + "% match";
        const description = document.createElement("p");
        description.textContent = movies[i].overview;
        slide.appendChild(img);
        slide.appendChild(text);
        slide.appendChild(description);
        results.appendChild(slide);
    }
    if (swiper) {
        swiper.destroy();
    }
    swiper = new Swiper(".swiper", {
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
    });

    // 5. Show the top 5 in a chart (Chart.js)
    const titles = [];
    const matches = [];
    for (let i = 0; i < movies.length && i < 5; i++) {
        titles.push(movies[i].title);
        matches.push(movies[i].match);
    }
    if (chart) {
        chart.destroy();
    }
    chart = new Chart(document.getElementById("matchChart"), {
        type: "bar",
        data: {
            labels: titles,
            datasets: [{ label: "Match %", data: matches }]
        }
    });

    // 6. Save the group to Supabase
    let topMovie = "";
    if (movies.length > 0) {
        topMovie = movies[0].title;
    }
    await fetch("/groups", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ groupName: groupName, members: preferences, topMovie: topMovie })
    });

    loadGroups();
}

// Get recent groups from Supabase and list them
async function loadGroups() {
    const response = await fetch("/groups");
    const groups = await response.json();
    const list = document.getElementById("recentGroups");
    list.innerHTML = "";
    for (let i = 0; i < groups.length; i++) {
        const item = document.createElement("li");
        item.textContent = groups[i].group_name + " picked " + groups[i].top_movie;
        list.appendChild(item);
    }
}

window.onload = loadGroups;
