// The syntax - An event listener takes two main arguments: the event type (what to listen for) and the callback function (what to do).
/*const button = document.querySelector('#myBtn');

button.addEventListener('click', (e) => {
    console.log("Button was clicked!");
}); */

/*const input = document.querySelector('#searchBar');

input.addEventListener('keydown', (e) => {
    console.log(`User pressed the ${e.key} key`);
});*/

const btn = document.createElement('button');
btn.innerText = "Click Me";
document.body.appendChild(btn);

// Regular Function: 'this' is the button
btn.addEventListener('click', function() {
    console.log("Regular function 'this':", this.innerText); 
});

// Arrow Function: 'this' is the Window/Global scope
btn.addEventListener('click', () => {
    console.log("Arrow function 'this':", this); 
});