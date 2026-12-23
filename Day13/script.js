class Employee {

    constructor(name, salary) {

        this.name = name;
        this.salary = salary;

    }

    getDetails() {

        return `${this.name} - ₹${this.salary}`;

    }

}

class Developer extends Employee {

    constructor(name, salary, skill) {

        super(name, salary);

        this.skill = skill;

    }

    getDetails() {

        return `${super.getDetails()} - Skill: ${this.skill}`;

    }

}

let employees = [];

const nameInput = document.getElementById("name");
const salaryInput = document.getElementById("salary");
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");

document.getElementById("addBtn").addEventListener("click", function() {

    try {

        const name = nameInput.value.trim();
        const salary = Number(salaryInput.value);

        if (!name) {
            throw new Error("Please enter employee name");
        }

        if (!Number.isFinite(salary) || salary <= 0) {
            throw new Error("Enter a valid salary");
        }

        const employee = new Developer(
            name,
            salary,
            "JavaScript"
        );

        employees.push(employee);

        const card = document.createElement("p");

        card.textContent = employee.getDetails();

        employeeList.appendChild(card);

        message.textContent = "Employee added successfully!";

        nameInput.value = "";
        salaryInput.value = "";

        console.log(employees);

    } catch (error) {

        message.textContent = error.message;

    }

});