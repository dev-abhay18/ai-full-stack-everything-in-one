let students = [
    {
        id: 1,
        name: "Rahul",
        marks: 85
    },
    {
        id: 2,
        name: "Aman",
        marks: 45
    },
    {
        id: 3,
        name: "Priya",
        marks: 92
    }
];

// Display all students
console.log("All Students:");

students.forEach(student => {
    console.log(student.name, student.marks);
});

// Students who passed (marks >= 50)
let passedStudents = students.filter(student => {
    return student.marks >= 50;
});

console.log("Passed Students:", passedStudents);

// Get only student names
let studentNames = students.map(student => {
    return student.name;
});

console.log("Student Names:", studentNames);

// Calculate average marks
let totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

let average = totalMarks / students.length;

console.log("Average Marks:", average);