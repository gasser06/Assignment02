import http from "http";
import fs from "fs";
import users from "./users.json";

http.createServer((req, res) => {
    const { method, url } = req;
    const id = url.split("/")[2];
    const save = () => fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const data = body ? JSON.parse(body) : {};
      res.setHeader("Content-Type", "application/json");

      //*--1)Create an API that adds a new user to your users stored in a JSON file
      if (method === "POST" && url === "/user") {
        const { name, age, email } = data;

        for (const key in users) {
          if (users[key].email === email) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ message: "Email already exists." }));
          }
        }
        const newId = Object.keys(users).length
          ? Math.max(...Object.keys(users).map(Number)) + 1
          : 1;
        users[newId] = { id: newId, name, age, email };
        save();
        res.statusCode = 201;
        return res.end(JSON.stringify({ message: "User added successfully." }));
      }
      //*--2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL
      if (method === "PATCH" && url.startsWith("/user/") && id) {
        if (!users[id]) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ message: "User ID not found." }));
        }
        if (data.name !== undefined) users[id].name = data.name;
        if (data.age !== undefined) users[id].age = data.age;
        if (data.email !== undefined) users[id].email = data.email;
        save();
        res.statusCode = 200;
        return res.end(JSON.stringify({ message: "User age updated successfully." }));
      }
      //*--3)Create an API that deletes a User by ID. The user id should be retrieved from the URL
      if (method === "DELETE" && url.startsWith("/user/") && id) {
        if (!users[id]) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ message: "User ID not found." }));
        }

        delete users[id];
        save();
        res.statusCode = 200;
        return res.end(JSON.stringify({ message: "User deleted successfully." }));
      }
      //*--4) Create an API that gets all users from the JSON file.
      if (method === "GET" && url === "/user") {
        res.statusCode = 200;
        return res.end(JSON.stringify(Object.values(users)));
      }
      //*--5)Create an API that gets User by ID.
      if (method === "GET" && url.startsWith("/user/") && id) {
        if (!users[id]) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ message: "User not found." }));
        }
        res.statusCode = 200;
        return res.end(JSON.stringify(users[id]));
      }

      res.statusCode = 404;
      res.end(JSON.stringify({ message: "Not found" }));
    });
  }).listen();