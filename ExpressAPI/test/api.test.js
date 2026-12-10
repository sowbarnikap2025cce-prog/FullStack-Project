import request from "supertest";
import express from "express";
import { describe, test, expect } from "@jest/globals";

const app = express();

app.use(express.json());

const users = [
    {
        id: 1,
        name: "Sowbarnika",
        email: "Sowbarnika@gmail.com"
    },
    {
        id: 2,
        name: "KaruIllan",
        email: "KAruIllan@gmail.com"
    },
    {
        id: 3,
        name: "Sasi",
        email: "Sasi@gmail.com"
    }
];

app.get("/users", (req, res) => {
    res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
});

app.post("/users/validate", (req, res) => {
    const { name, email } = req.body;

    const valid = Boolean(name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));

    res.status(200).json({ valid });
});

describe("User Management API Testing", () => {

    test("GET - Should return all users", async () => {
        const response = await request(app).get("/users");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(3);
    });

    test("GET - Should return user by ID", async () => {
        const response = await request(app).get("/users/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Sowbarnika");
    });

    test("GET - Should return 404 for missing user", async () => {
        const response = await request(app).get("/users/100");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("User not found");
    });

    test("POST - Should accept valid user", async () => {
        const response = await request(app)
            .post("/users/validate")
            .send({
                name: "Jayaruba",
                email: "jayaruba@gmail.com"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.valid).toBe(true);
    });

    test("POST - Should reject invalid user", async () => {
        const response = await request(app)
            .post("/users/validate")
            .send({
                name: "",
                email: "invalidemail"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.valid).toBe(false);
    });

});
