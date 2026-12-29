
const form = document.getElementById("careerForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    let name = document.getElementById("name").value;
    let subject = document.getElementById("subject").value;
    let skill = document.getElementById("skill").value;
    let interest = document.getElementById("interest").value;

    let career = "";
    let description = "";
    let skills = "";

    // Career recommendation
    if (subject === "computer" && skill === "coding") {
        career = "Software Developer";
        description = "You can build websites and applications.";
        skills = "HTML, CSS, JavaScript, Python";
    }

    else if (subject === "maths" && skill === "analysis") {
        career = "Data Scientist";
        description = "You can analyse data and solve problems.";
        skills = "Python, Statistics, SQL, Machine Learning";
    }

    else if (subject === "biology" && interest === "healthcare") {
        career = "Healthcare Professional";
        description = "You can explore careers in healthcare.";
        skills = "Biology, Communication, Research";
    }

    else if (interest === "business") {
        career = "Business Analyst";
        description = "You can analyse business problems and data.";
        skills = "Excel, SQL, Communication, Analytics";
    }

    else if (interest === "design" || skill === "design") {
        career = "UI/UX Designer";
        description = "You can create user-friendly digital designs.";
        skills = "Figma, UI Design, UX Research, Creativity";
    }

    else {
        career = "Technology Professional";
        description = "You can explore different technology careers.";
        skills = "Programming, Communication, Problem Solving";
    }

    // Display result
    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>Hello, ${name}!</h2>
        <h3>Your Recommended Career:</h3>
        <h2>${career}</h2>
        <p>${description}</p>
        <h3>Skills to Learn:</h3>
        <p>${skills}</p>
        <p>Keep learning and exploring your interests!</p>
    `;

});
