// The syntex - An event listener takes two main arguments: the event type (what to listen for) and the callback function (what to do).
/*const button = document.querySelector('#newBtn');

button.addEventListener('click' = (e) => {
    console.log("Button Clicked");
});*/

/*const input = document.querySelector(#searchBar);

input.addEventListner('keydown' = (e) => {
    console.log(`User pressed the ${e.key} key.`);
});*/

const btn = document.createElement('button');
btn.innerText = "Click Me";
document.body.appendChild(btn);

// Regular Function: 'this' is the button
btn.addEventListener('click', function() {
    console.log("Regular function 'this':", btn.innerText)
});

// Arrow Function: 'this' is the Window/Global scope
btn.document.addEventListener('click', () => {
    console.log("Arrow function 'this':", this);
})