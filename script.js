let employees = [];

function addEmployee() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let salary = document.getElementById("salary").value;

    if (name === "" || role === "" || salary ==="") {
        alert ("Please fill all fields");
        return;
    }

    let employee = {
        id: Date.now(),
        name,
        role,
        salary
    };

    employees.push(employee);
    displayEmployees();

    document.getElementById("name").value = "";
    document.getElementById("role").value = "";
    document.getElementById("salary").value = "";
}
function displayEmployees() {
    let list = document.getElementById("employeelist");
    list.innerHTML = "";

    employees.forEach(emp => {
        let row = `
            <tr>
               <td>${emp.name}</td>
               <td>${emp.role}</td>
               <td>${emp.salary}</td>
               <td>
                 <button onclick="deleteEmployees(${emp.id})">Delete</button>
               </td>
            </tr>
        `;
        list.innerHTML += row;
    })
}

function deleteEmployees(id) {
    employees = employees.filter(emp => emp.id !== id);
    displayEmployees()
}