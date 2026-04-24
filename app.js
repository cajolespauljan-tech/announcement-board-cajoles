const input = document.getElementById("messageInput");
const outputBox = document.getElementById("outputBox");
const button = document.getElementById("postBtn");

// Function to post announcement
function postAnnouncement() {
    let message = input.value.trim();

    // Prevent empty message
    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    // Create new announcement element
    let newPost = document.createElement("p");
    newPost.innerText = message;

    // Add to output box
    outputBox.appendChild(newPost);

    // Clear input
    input.value = "";
}

// Button click event
button.addEventListener("click", postAnnouncement);

// Press Enter to post
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        postAnnouncement();
    }
});