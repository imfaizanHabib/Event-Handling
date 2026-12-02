/*const heading = document.querySelector('#main-heading');
if (heading) {
    heading.textContent = "Welcome, Faizan Habib";
    heading.style.color = "blue"; // Corrected lowercase 's'
    }
*/   
// Event Listeners: the interaction
const btn = document.querySelector('.submit-btn');

if (btn) {
    btn.addEventListener('click', () => {
        console.log("Button was clicked in the browser!");
        btn.style.backgroundColor = "green";
        btn.textContent = "Submitted";
    });
}

// Adding a new item to a list
/*const newList = document.createElement("li");
newList.textContent = "New Skill: MERN Stack";

const parent = document.getElementById("skill-list");
parent.appendChild(newList); // It's now visible on the screen!*/