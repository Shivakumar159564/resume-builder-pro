// ======================
// PHOTO UPLOAD
// ======================

document.getElementById("photo").addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {

            document.getElementById("profilePreview").src =
                e.target.result;

            localStorage.setItem(
                "profilePhoto",
                e.target.result
            );
        };

        reader.readAsDataURL(file);
    }
});

// Load saved photo

const savedPhoto =
    localStorage.getItem("profilePhoto");

if (savedPhoto) {
    document.getElementById("profilePreview").src =
        savedPhoto;
}


// ======================
// GENERATE RESUME
// ======================

function generateResume() {

    document.getElementById("rName").innerText =
        document.getElementById("name").value;

    document.getElementById("rTitle").innerText =
        document.getElementById("title").value;

    document.getElementById("rEmail").innerHTML =
        "📧 " +
        document.getElementById("email").value;

    document.getElementById("rPhone").innerHTML =
        "📞 " +
        document.getElementById("phone").value;

    document.getElementById("rAddress").innerHTML =
        "📍 " +
        document.getElementById("address").value;

    document.getElementById("rSummary").innerText =
        document.getElementById("summary").value;

    document.getElementById("rEducation").innerText =
        document.getElementById("education").value;

    document.getElementById("rExperience").innerText =
        document.getElementById("experience").value;

    document.getElementById("rProjects").innerText =
        document.getElementById("projects").value;

    // SKILLS

    let skills =
        document.getElementById("skills")
        .value
        .split(",");

    let skillsList =
        document.getElementById("rSkills");

    skillsList.innerHTML = "";

    skills.forEach(skill => {

        if (skill.trim() !== "") {

            let li =
                document.createElement("li");

            li.innerText =
                skill.trim();

            skillsList.appendChild(li);
        }

    });

    // LANGUAGES

    let languages =
        document.getElementById("languages")
        .value
        .split(",");

    let languageList =
        document.getElementById("rLanguages");

    languageList.innerHTML = "";

    languages.forEach(language => {

        if (language.trim() !== "") {

            let li =
                document.createElement("li");

            li.innerText =
                language.trim();

            languageList.appendChild(li);
        }

    });

}


// ======================
// DARK MODE
// ======================

function toggleDarkMode() {

    document.body.classList.toggle(
        "dark-mode"
    );

}


// ======================
// AI SUMMARY
// ======================

function generateAISummary() {

    const name =
        document.getElementById("name").value;

    const title =
        document.getElementById("title").value;

    const skills =
        document.getElementById("skills").value;

    document.getElementById("summary").value =
        `${name} is a highly motivated ${title} with expertise in ${skills}. Passionate about innovation, teamwork, problem solving and delivering high quality results.`;

}


// ======================
// TEMPLATE SWITCHING
// ======================

document.getElementById("templateSelect")
.addEventListener("change", function () {

    const resume =
        document.getElementById("resume");

    resume.className =
        "resume-section " +
        this.value;

});


// ======================
// AUTO SAVE
// ======================

const fields =
    document.querySelectorAll(
        "input, textarea"
    );

fields.forEach(field => {

    field.value =
        localStorage.getItem(field.id)
        || "";

    field.addEventListener(
        "input",
        () => {

            localStorage.setItem(
                field.id,
                field.value
            );

        }
    );

});


// ======================
// PDF DOWNLOAD
// ======================

function downloadPDF() {

    const resume =
        document.getElementById("resume");

    const options = {

        margin: 0.5,

        filename:
            "Resume.pdf",

        image: {
            type: "jpeg",
            quality: 1
        },

        html2canvas: {
            scale: 2
        },

        jsPDF: {
            unit: "in",
            format: "a4",
            orientation: "portrait"
        }

    };

    html2pdf()
        .set(options)
        .from(resume)
        .save();

}


// ======================
// AUTO GENERATE
// ======================

window.onload = function () {

    generateResume();

};