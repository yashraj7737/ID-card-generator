
const fields = [
    "name", "course", "branch", "semester",
    "dob", "father", "mobile", "address"
];

function updateCard() {
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const branch = document.getElementById("branch").value.trim();
    const semester = document.getElementById("semester").value;
    const dob = document.getElementById("dob").value;
    const father = document.getElementById("father").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !course || !branch || !semester ||
        !dob || !father || !mobile || !address) {
        alert("Please fill all student details.");
        return false;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return false;
    }

    const birthDate = new Date(dob + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (birthDate > today) {
        alert("Date of birth cannot be in the future.");
        return false;
    }

    document.getElementById("showName").textContent = name;
    document.getElementById("showCourse").textContent = course;
    document.getElementById("showBranch").textContent = branch;
    document.getElementById("showSemester").textContent = semester;

    document.getElementById("showDob").textContent =
        birthDate.toLocaleDateString("en-IN");

    document.getElementById("showFather").textContent = father;
    document.getElementById("showMobile").textContent = mobile;
    document.getElementById("showAddress").textContent = address;

    return true;
}

document.getElementById("generateBtn").addEventListener("click", updateCard);

document.getElementById("photo").addEventListener("change", function() {
    const file = this.files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            document.getElementById("previewPhoto").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});

const frontCard = document.getElementById("frontCard");
const backCard = document.getElementById("backCard");

document.getElementById("frontTab").addEventListener("click", function() {
    frontCard.classList.remove("hidden");
    backCard.classList.add("hidden");

    this.classList.add("active");
    document.getElementById("backTab").classList.remove("active");
});

document.getElementById("backTab").addEventListener("click", function() {
    backCard.classList.remove("hidden");
    frontCard.classList.add("hidden");

    this.classList.add("active");
    document.getElementById("frontTab").classList.remove("active");
});

document.getElementById("downloadBtn").addEventListener("click", function() {
    if (!updateCard()) return;

    const cards = document.createElement("div");

    cards.style.display = "flex";
    cards.style.flexDirection = "column";
    cards.style.gap = "20px";
    cards.style.padding = "15px";
    cards.style.background = "white";

    const front = frontCard.cloneNode(true);
    const back = backCard.cloneNode(true);

    front.classList.remove("hidden");
    back.classList.remove("hidden");

    front.style.boxShadow = "none";
    back.style.boxShadow = "none";

    cards.appendChild(front);
    cards.appendChild(back);

    html2pdf().set({
        margin: 10,
        filename: "Student_ID_Card.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }
    }).from(cards).save();
});
