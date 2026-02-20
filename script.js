let clickCount = 0;
const messages = [
    "Hello Abhishek",
    "Welcome Abhishek!",
    "Nice to see you, Abhishek!",
    "Have a great day, Abhishek!",
    "You clicked the button!"
];

function changeText() {
    clickCount++;
    const title = document.getElementById('title');

    if (clickCount < messages.length) {
        title.textContent = messages[clickCount];
    } else {
        title.textContent = `You clicked ${clickCount} times!`;
    }
}
