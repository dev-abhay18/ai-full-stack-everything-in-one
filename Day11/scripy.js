let students = [];

function createStudent(name, course, ...skills) {

    return {
        id: Date.now(),
        name,
        course,
        skills
    };

}

let button = document.getElementById("saveBtn");

button.addEventListener("click", function() {

    let name = document.getElementById("name").value.trim();

    let course = document.getElementById("course").value.trim();

    if (!name || !course) {
        alert("Please enter name and course");
        return;
    }

    let student = createStudent(
        name,
        course,
        "HTML",
        "CSS",
        "JavaScript"
    );

    students = [...students, student];

    let { name: studentName, course: studentCourse, skills } = student;

    document.getElementById("result").innerHTML = `
        <h2>${studentName}</h2>
        <p>Course: ${studentCourse}</p>
        <p>Skills: ${skills.join(", ")}</p>
    `;

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";

    console.log(students);

});