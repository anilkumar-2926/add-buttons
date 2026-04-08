var btn = document.querySelector('#btn');
var container = document.querySelector('#container');
var count = 1;

btn.addEventListener('click', () => {

    // Create the button element
    let btnEle = document.createElement('button');
    btnEle.textContent = "Button - " + count;
    count++;

    // Remove the button when clicked
    btnEle.addEventListener('click', () => {
        btnEle.remove();
    });

    // Add the element to the parent container
    container.appendChild(btnEle);
});