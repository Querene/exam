const express = require("express");
const db = require("./database");
const Student = require("./Student");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

db.sync()
    .then(() => console.log("successfull connected"))
    .catch(err => console.log(err));

app.get("/", async (req, res) => {
    const students = await Student.findAll();

    let output = `
<!DOCTYPE html>
<html>
<head>
    <title>Employee Registration</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f2f2f2;
        }

        form {
            background-color: white;
            width: 350px;
            margin: 30px auto;
            padding: 20px;
            border-radius: 8px;
        }

        h2 {
            text-align: center;
            color: #333;
        }

        label {
            display: block;
            font-weight: bold;
        }

        input, select, textarea {
            width: 100%;
            padding: 8px;
            margin-top: 5px;
            box-sizing: border-box;
        }

        button {
            background-color: green;
            color: white;
            padding: 10px;
            border: none;
            width: 100%;
            cursor: pointer;
            border-radius: 5px;
        }

        button:hover {
            background-color: darkgreen;
        }
    </style>
</head>
<body>

<h2>Employee Registration</h2>

<form action="/register" method="POST">
    <label>Employee Code</label>
    <input type="text" name="employeeCode" required><br><br>

    <label>First Name</label>
    <input type="text" name="firstname" required><br><br>

    <label>Last Name</label>
    <input type="text" name="lastname" required><br><br>

    <label>Gender</label>
    <select name="gender" required>
        <option value="">Select Gender</option>
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
    </select><br><br>

    <label>Date of Birth</label>
    <input type="date" name="dateOfBirth" required><br><br>

    <label>Email</label>
    <input type="email" name="email" required><br><br>

    <label>Phone</label>
    <input type="tel" name="phone" required><br><br>

    <label>Department</label>
    <input type="text" name="department" required><br><br>

    <label>Position</label>
    <input type="text" name="position" required><br><br>

    <label>Salary</label>
    <input type="number" name="salary" min="0" step="0.01" required><br><br>

    <label>Hire Date</label>
    <input type="date" name="hiredDate" required><br><br>

    <label>Address</label>
    <textarea name="address" required></textarea><br><br>

    <button type="submit">Register Employee</button>
</form>

</body>
</html>

<h2>REGISTERD STUDENT</h2>

<table border="1" cellpadding="10">
<tr>
    <th>ID</th>
    <th>Employee Code</th>
    <th>First Name</th>
    <th>Last Name</th>
    <th>Gender</th>
    <th>Date of Birth</th>
    <th>Email</th>
    <th>Phone</th>
    <th>Department</th>
    <th>Position</th>
    <th>Salary</th>
    <th>Hire Date</th>
    <th>Address</th>
    <th>Actions</th>
</tr>
`;

    students.forEach(student => {
        output += `
        <tr>
            <td>${student.id}</td>
            <td>${student.employeeCode}</td>
            <td>${student.firstname}</td>
            <td>${student.lastname}</td>
            <td>${student.gender}</td>
            <td>${student.dateOfBirth}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.department}</td>
            <td>${student.position}</td>
            <td>${student.salary}</td>
            <td>${student.hiredDate}</td>
            <td>${student.address}</td>
            <td>
         
  
    <a href="/update/${student.id}">Update</a>


    <form action="/delete/${student.id}" method="POST">
        <button type="submit">Delete</button>
    </form>

            </td>
        </tr>
        `;
    });

    output += "</table>";

    res.send(output);
});
 
app.post("/register", async(req,res)=>{
      try {
        await Student.create({
            employeeCode: req.body.employeeCode,
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            gender: req.body.gender,
            dateOfBirth: req.body.dateOfBirth,
            email: req.body.email,
            phone: req.body.phone,
            department: req.body.department,
            position: req.body.position,
            salary: req.body.salary,
            hiredDate: req.body.hiredDate,
            address: req.body.address
        });

        res.redirect("/");

    } catch (error) {
        console.log(error);
        res.status(500).send("Employee registration failed: " + error.message);
    }


});
app.get("/update/:id", async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);

        if (!student) {
            return res.status(404).send("Employee not found");
        }

        let output = `
        <link rel="stylesheet" href="/style.css">
        <h2>UPDATE EMPLOYEE</h2>

       <form action="/update/${student.id}" method="POST">

            <label>Employee Code</label>
            <input type="text" name="employeeCode" value="${student.employeeCode}" required><br><br>

            <label>First Name</label>
            <input type="text" name="firstname" value="${student.firstname}" required><br><br>

            <label>Last Name</label>
            <input type="text" name="lastname" value="${student.lastname}" required><br><br>

            <label>Gender</label>
            <select name="gender" required>
                <option value="MALE" ${student.gender === "MALE" ? "selected" : ""}>Male</option>
                <option value="FEMALE" ${student.gender === "FEMALE" ? "selected" : ""}>Female</option>
            </select><br><br>

            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" value="${student.dateOfBirth}" required><br><br>

            <label>Email</label>
            <input type="email" name="email" value="${student.email}" required><br><br>

            <label>Phone</label>
            <input type="tel" name="phone" value="${student.phone}" required><br><br>

            <label>Department</label>
            <input type="text" name="department" value="${student.department}" required><br><br>

            <label>Position</label>
            <input type="text" name="position" value="${student.position}" required><br><br>

            <label>Salary</label>
            <input type="number" name="salary" value="${student.salary}" step="0.01" required><br><br>

            <label>Hire Date</label>
            <input type="date" name="hiredDate" value="${student.hiredDate}" required><br><br>

            <label>Address</label>
            <textarea name="address" required>${student.address}</textarea><br><br>

            <button type="submit">Update Employee</button>

        </form>
        `;

        res.send(output);

    } catch (error) {
        console.log(error);
        res.status(500).send("Error displaying edit form");
    }
});
app.post("/update/:id", async (req, res) => {
    try {
        await Student.update({
            employeeCode: req.body.employeeCode,
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            gender: req.body.gender,
            dateOfBirth: req.body.dateOfBirth,
            email: req.body.email,
            phone: req.body.phone,
            department: req.body.department,
            position: req.body.position,
            salary: req.body.salary,
            hiredDate: req.body.hiredDate,
            address: req.body.address
        }, {
            where: {
                id: req.params.id
            }
        });

        res.redirect("/");

    } catch (error) {
        console.log(error);
        res.status(500).send("Update failed: " + error.message);
    }
});
app.post("/delete/:id", async (req, res) => {
    try {
        await Student.destroy({
            where: {
                id: req.params.id
            }
        });

        res.redirect("/");

    } catch (error) {
        console.log(error);
        res.status(500).send("Delete failed: " + error.message);
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});