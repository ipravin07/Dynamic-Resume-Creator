const inputField = document.querySelector(".inputField");
const main = document.querySelector(".resume-builder");
const outputContainer = document.querySelector(".output-container");

let isHidden = true;
function hide() {
    console.log("hide() is called");
  if (isHidden) {
    main.style.display = "none";
    isHidden = false;

    outputContainer.style.display = "block";
    outputContainer.innerHTML = `
        <div class="output">
        <div class= "heading">
        <h1>${inputField.elements["name"].value}</h1>
        <h4>${inputField.elements["title"].value}</h4>
        </div>
        <div class= "info">
        <div class= "left">

        <div class= "box">
        <h2>Objective</h2>
        <p>${inputField.elements["objective"].value}</p>
        </div>

        <div class= "box">
        <h2>Skills</h2>
        <p>${inputField.elements["skills"].value}</p>
        </div>

        <div class= "box">
        <h2>Academic Details</h2>
        <p>${inputField.elements["academic_details"].value}</p>
        </div>

        <div class= "box">
        <h2>Contact</h2>
        <p>${inputField.elements["contact"].value}</p>
        </div>
        </div>

        <div class="right">
        <div class= "box">
        <h2>Work Experience</h2>
        <p>${inputField.elements["work_experience"].value}</p>
        </div>

        <div class= "box">
        <h2>Achievements</h2>
        <p>${inputField.elements["achievements"].value}</p>
        </div>

        <div class= "box">
        <h2>Projects</h2>
        <p>${inputField.elements["projects"].value}</p>
        </div>
        </div>
        </div>
        </div>
        `;
  } else{
    main.style.display="block";
    isHidden= true;

    outputContainer.style.display= "none";
    outputContainer.innerHTML="";
  }
}