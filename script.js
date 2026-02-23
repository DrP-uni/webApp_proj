// ----------------------
// GIVEN DATA (DO NOT MODIFY)
// ----------------------
class Student {
    constructor(name, house, point) {
        this.name = name;
        this.house = house;
        this.point = point;
    }

    getInfo() {
        return this.name + " - " + this.house + " (" + this.point + ")";
    }
}

const originalStudents = [
new Student("Harry", "Gryffindor", 50),
new Student("Draco", "Slytherin", 40),
new Student("Hermione", "Gryffindor", 60),
new Student("Luna", "Ravenclaw", 30)
];

let students = [...originalStudents];

const houseColor = {
    Gryffindor: "red",
    Slytherin: "green",
    Ravenclaw: "blue",
    Hufflepuff: "#FFC000"
};

const btnLoad = document.querySelector("#btnLoad");
let divStudents = document.querySelector("#studentList");
const pTotal = document.querySelector("#total");
btnLoad.addEventListener("click", () => {
    divStudents.innerHTML = "";
    totalPoints = 0;
    for(const student of students){
        let p = document.createElement("p");
        p.textContent = student.getInfo();
        divStudents.appendChild(p);
        p.setAttribute("style", "color:" + houseColor[student.house]);
        totalPoints += student.point;
    }
    pTotal.textContent = "Total Points: " + totalPoints;
})

const btnClear = document.querySelector("#btnClear");
btnClear.addEventListener("click", () => {
    divStudents.innerHTML = "";
    students = [...originalStudents];
    pTotal.textContent = "Total Points: 0"
})

const btnAdd = document.querySelector("#btnAdd");
const txtName = document.querySelector("#txtName");
const selHouse = document.querySelector("#selHouse");
const txtScore = document.querySelector("#txtScore");

btnAdd.addEventListener("click", () => {
    const name = txtName.value;
    const house = selHouse.value;
    const score = Number(txtScore.value);

    const s = new Student(name, house, score);
    students.push(s);
    let p = document.createElement("p");
    p.textContent = s.getInfo();
    divStudents.appendChild(p);
    p.setAttribute("style", "color:" + houseColor[s.house]);
    totalPoints = 0;
    for(const student of students){
        totalPoints += student.point;
    }
    pTotal.textContent = "Total Points: " + totalPoints;
    txtName.value = "";
    selHouse.value = "";
    txtScore.value = ""
    alert("Student added");
})