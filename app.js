const colors = [
	'red',
	'orange',
	'yellow',
	'green',
	'blue',
	'purple',
	'indigo',
	'violet'
];

const changeColor = function() {
	const h1 = document.querySelector('h1');
	h1.style.color = this.style.backgroundColor;
}

// create container variable selecting HTML section given id of boxes
const container = document.querySelector('#boxes');

//loop over colors to create div container, assign 'box' css class, and append colour box to container variable so that it shows up on the page
for (let color of colors){
	const box = document.createElement('div');
	box.style.backgroundColor = color;
	box.classList.add('box');
	container.appendChild(box);
	// since the addEventListener method lives inside the for loop, each event is ad ded to the specific box created at the start of each loop
	// remember that 'this' (which is within the printColor() function) when referred to within an object, refers to the object.
	box.addEventListener('click', changeColor);
}

// what this event is saying: if a key is pressed any time while on this document body, console.log the event object
// this exercise shows that the key that has been pressed is STORED in the event object!!
document.body.addEventListener('keypress', function(e) {
	console.log(e);
})

