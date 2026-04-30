let subBtn = document.getElementById("sub-btn");
let msgBtn = document.getElementById("msg-btn");
subBtn.addEventListener("click", () => {
    subBtn.classList.toggle("active");
    if (subBtn.textContent === "Subscribe") {
        subBtn.textContent = "Subscribed";
    } else {
        subBtn.textContent = "Subscribe";
    }
})

msgBtn.addEventListener("click", () => {
    msgBtn.classList.toggle("active");
    if(msgBtn.textContent === "Message") {
        msgBtn.textContent = "Messaging";
    } else {
        msgBtn.textContent = "Message";
    }
})