// Student Manager Program

// Array to store multiple students
let students = [
    {
        name: "Ravi",
        marks: [80, 75, 90]
    },
    {
        name: "Anu",
        marks: [70, 85, 78]
    },
    {
        name: "Kiran",
        marks: [88, 92, 84]
    }
];

// Function to calculate average marks
function calculateAverage(marks) {
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    return total / marks.length;
}

// Display student details and average marks
console.log("Student Manager");
console.log("----------------");

for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let average = calculateAverage(student.marks);

    console.log("Student Name: " + student.name);
    console.log("Marks: " + student.marks.join(", "));
    console.log("Average Marks: " + average.toFixed(2));
    console.log("----------------");
}