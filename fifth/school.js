let countStudent = document.getElementById("count-student");
let saveEl = document.getElementById("previous-enter");
let count=0;
//let's create a function to count the number of students in the school
function countStudents() {
    count = count + 1;
    countStudent.textContent = count;
}
function saveStudent(){
    let countStr = count + "-";
    saveEl.textContent = saveEl.textContent + countStr;
    countStudent.textContent = 0;
    count = 0;
}