require("dotenv").config();
const express = require("express");
const con = require("./dbcon");
const app = express();
const PORT = process.env.PORT;
let users = null;

app.use(express.urlencoded({ extended: true }));

con.query("select * from users", (err, result) => {
  if (err) {
    throw err;
  }
  users = result;
});

app.get("/users", (req, res) => {
  const html = `
        <ul>
            ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
        </ul>
    `;
  res.send(html);
});

app.get("/api/users", (req, res) => {
  res.json(users);
});

app
  .route("/api/user/:id")
  .get((req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find((user) => {
      return user.id === id;
    });
    res.json(user);
  })
  .patch((req, res) => {
    res.json({ status: "panding" });
  })
  .delete((req, res) => {
    res.json({ status: "pandind" });
  });

app.post("/api/user", (req, res) => {
  const data = req.body
//   con.query("insert first_name,")
  
});

app.listen(PORT, () => {
  console.log(`Server Started: http://localhost:${PORT}`);
});
