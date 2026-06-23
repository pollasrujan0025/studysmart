let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

displaySubjects();

function addSubject() {

    let subject = document.getElementById("subject").value;
    let examDate = document.getElementById("examDate").value;

    if (subject === "" || examDate === "") {
        alert("Please fill all fields");
        return;
    }

    subjects.push({
        subject: subject,
        examDate: examDate
    });

    localStorage.setItem("subjects", JSON.stringify(subjects));

    displaySubjects();

    document.getElementById("subject").value = "";
    document.getElementById("examDate").value = "";
}

function displaySubjects() {

    let list = document.getElementById("subjectList");

    list.innerHTML = "";

    subjects.forEach((item, index) => {

        let today = new Date();
        let exam = new Date(item.examDate);

        let difference = exam - today;
        let daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

        let status = "";
        if (daysLeft < 0) {
            status = "❌ Exam Completed";
        }
        else if (daysLeft <= 7) {
            status = "⚠️ Exam Soon!";
        }
        else {
            status = "✅ Upcoming Exam";
        }

        let li = document.createElement("li");

li.innerHTML =
    `<strong>${item.subject}</strong>
    - Exam Date: ${item.examDate}
    | ⏳ ${daysLeft} days left
    | ${status}
    <button onclick="editSubject(${index})">Edit</button>
    <button onclick="deleteSubject(${index})">Delete</button>`;

list.appendChild(li);

    });

}

function deleteSubject(index){

    subjects.splice(index,1);

    localStorage.setItem("subjects", JSON.stringify(subjects));

    displaySubjects();
}

function updateProgress(){

    let progress = document.getElementById("progress").value;

    if(progress === ""){
        alert("Enter progress");
        return;
    }

    if(progress < 0 || progress > 100){
        alert("Enter value between 0 and 100");
        return;
    }

    document.getElementById("progressText").innerHTML =
        "Progress: " + progress + "%";

    document.getElementById("progressBar").style.width =
        progress + "%";
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }
}

function generateQuote(){

    let quotes = [
        "Success is the sum of small efforts repeated daily.",
        "Believe in yourself and all that you are.",
        "Dream big and dare to fail.",
        "Your future is created by what you do today.",
        "Don't watch the clock; do what it does. Keep going."
    ];

    let randomIndex =
        Math.floor(Math.random() * quotes.length);

    document.getElementById("quoteText").innerHTML =
        quotes[randomIndex];
}

function searchSubject(){

    let searchValue =
        document.getElementById("searchBox")
        .value
        .toLowerCase();

    let listItems =
        document.querySelectorAll("#subjectList li");

    listItems.forEach(item => {

        let text =
            item.textContent.toLowerCase();

        if(text.includes(searchValue)){
            item.style.display = "flex";
        }else{
            item.style.display = "none";
        }

    });
}

window.onload = function(){

    let theme = localStorage.getItem("theme");

    if(theme === "dark"){
        document.body.classList.add("dark-mode");
    }

    let savedProgress = localStorage.getItem("progress");

    if(savedProgress){

        document.getElementById("progressText").innerHTML =
            "Progress: " + savedProgress + "%";

        document.getElementById("progressBar").style.width =
            savedProgress + "%";
    }
}
let timeLeft = 25 * 60;
let timerInterval;

function startTimer(){

    clearInterval(timerInterval);

    timerInterval = setInterval(function(){

        let minutes =
            Math.floor(timeLeft / 60);

        let seconds =
            timeLeft % 60;

document.getElementById("timer").innerHTML = minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

        timeLeft--;

        if(timeLeft < 0){

            clearInterval(timerInterval);

            alert("🎉 Study Session Completed!");
        }

    },1000);
}

function resetTimer(){

    clearInterval(timerInterval);

    timeLeft = 25 * 60;

    document.getElementById("timer").innerHTML =
        "25:00";
}
function editSubject(index){

    let newSubject = prompt(
        "Enter new subject name:",
        subjects[index].subject
    );

    if(newSubject === null || newSubject === ""){
        return;
    }

    let newDate = prompt(
        "Enter new exam date (YYYY-MM-DD):",
        subjects[index].examDate
    );

    if(newDate === null || newDate === ""){
        return;
    }

    subjects[index].subject = newSubject;
    subjects[index].examDate = newDate;

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );

    displaySubjects();
}