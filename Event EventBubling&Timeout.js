let button = document.getElementById("btn")
button.addEventListener("click", ()=>{
    alert("I was clicked")  //another method
    document.querySelector(".btn").innerHTML= "Hello"
})

//more method : https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent 

// Event	Meaning
// click	Mouse click
// dblclick	Double click
// mouseover	Mouse enters an element
// mouseout	Mouse leaves an element
// mousemove	Mouse moves
// keydown	Keyboard key pressed
// keyup	Keyboard key released
// input	Input value changes
// change	Input value is committed/changed
// submit	Form submitted
// focus	Element gets focus
// blur	Element loses focus
// load	Resource or page loads
// scroll	Page or element scrolls