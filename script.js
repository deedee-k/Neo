function calculateSalary() {
    let salary = document.getElementById("salary").value;

    IF (salary =="") {
        alert("please enter salary");
        return;

    }

    let tax = salary * 0.15;
    let pension = salary * 0.15;
    let net = salary - tax - pansion;
    

    document.getElementById("result").innerHTML =
    "tax: " + tax + "<br>" +
    "pension: " + net + "<br>";

}

function addEmployee() {
    let name = document.getElementById("empName").value;
    let id = document.getElementById(empId).value;
    
    if (name === "" || id === "") {
        alert("please fill all field");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = "ID: " + " | Name: " + name;

    document.getElementById("empList").appendChild(li);

    document.getElementById("empName").value = "";
    document.getElementById("empId").value = "";
}

    