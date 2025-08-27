const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");
const generateBtn = document.getElementById("generateBtn");
const bar = document.getElementById("bar");
const feedbackList = document.getElementById("feedback");

// Show/hide password
toggleBtn.onclick = () => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
};

// Real-time validation
passwordInput.addEventListener("input", () => {
    fetch("/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput.value })
    })
    .then(res => res.json())
    .then(data => {
        updateStrengthBar(data.score);
        showFeedback(data.feedback);
    });
});

// Password generator
generateBtn.onclick = () => {
    fetch("/generate")
        .then(res => res.json())
        .then(data => {
            passwordInput.value = data.password;
            passwordInput.dispatchEvent(new Event("input"));
        });
};

function updateStrengthBar(score) {
    const strengthColors = ["red", "orange", "yellow", "#66ff66", "lime"];
    const percent = (score / 5) * 100;
    bar.style.width = percent + "%";
    bar.style.background = strengthColors[score - 1] || "red";
}

function showFeedback(messages) {
    feedbackList.innerHTML = "";
    messages.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg;
        feedbackList.appendChild(li);
    });
}
