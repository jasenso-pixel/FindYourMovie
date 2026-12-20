let personCount = 0;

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
        `;

        groupMembers.appendChild(person);
}

function findMovies() {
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
    }

    preferences.push({
        name: name, genre: genre, rating: rating, runtime: Number(runtime)
    });
}
    console.log("Group Name:", groupName);
    console.log("Group Preferences:", preferences);

    document.getElementById("movieResults").innerHTML = "<p>Preferences collected successfully!</p>";

}
