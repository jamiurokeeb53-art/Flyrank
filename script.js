const sendBtn =
document.getElementById("send-btn");
const input =
document.getElementById("user-input");
const messages =
document.getElementById("messages");

sendBtn.addEventListener("click", function () {
    const question = input.value.trim().toLowerCase();

    if (question === "") return;

    messages.innerHTML += `<p><strong>You:</strong> ${question}</p>`;

    let reply = "";

    if (question.includes("hello") ||
    question.includes("hi")) {
        reply = "Hello! Welcome to Jamiu Rokeeb's portfolio.";
    } else if
    (question.includes("who is jamiu")) {
        reply = "Jamiu Rokeeb is a Front-End Developer and AI enthusiast.";
    } else if
    (question.includes("skills")) {
        reply = "Jamiu's skills include HTML, CSS, JvaScript, Git and GitHub.";
    } else if (question.includes("project")) {
        reply="His main project is an AI Portfolio built for the FlyRank Capstone.";
    } else if (question.includes("contact")) {
        reply = "You can contact Jamiu using the Contact page.";
    } else {
        reply = "I'm still learning. Please ask about Jamiu, his skills, projects, or contact information";
    }

    messages.innerHTML += `<p><strong>AI:</strong> ${reply}</p>`;

    input.value = "";
    messages.scrollTop = messages.scrollHeight;
});
input.addEventListener("keypress", function(event) {
     if (event.key === "Enter") {
        sendBtn.click();
}
});
   


