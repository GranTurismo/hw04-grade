//This is program to check if student passed Exam or not

const score = 87;

let grade;

if (score >= 90) {
    grade = 'A';
}
else if (score >= 70 && score < 90) {
    grade = 'B';
}
else if (score > 50 && score < 70) {
    grade = 'C';
}
else {
    grade = 'F';
}

console.log(`Final result: ${grade === 'F' ? "Failed" : "Passed"}`);

switch (grade) {
    case 'A':
        console.log("Exam has been passed with A grade");
        break;
    case 'B':
        console.log("Exam has been passed with B grade");
        break;
    case 'C':
        console.log("Exam has been passed with C grade");
        break;
    default:
        console.log("You have been failed");
}