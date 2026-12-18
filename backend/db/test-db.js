import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const dbPath = path.resolve("./catuangku2.db");

const db = new DatabaseSync(dbPath);

console.log("Database:", dbPath);

// Periksa tabel
console.log(
    "Tabel:",
    db.prepare(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table'
    `).all()
);

// Insert data pengujian
const insert = db.prepare(`
    INSERT INTO users (
        uuid,
        nama_user,
        role,
        password,
        created_at,
        updated_at
    )
    VALUES (
        @uuid,
        @nama_user,
        @role,
        @password,
        @created_at,
        @updated_at
    )
`);

const now = new Date().toISOString();

const result = insert.run({
    uuid: "testing-004",
    nama_user: "testinguser4",
    role: "User",
    password: "testing-hash",
    created_at: now,
    updated_at: now
});

console.log("INSERT:", result);

// Baca data
const users = db.prepare(`
    SELECT id, uuid, nama_user, role
    FROM users
`).all();

console.log("HASIL SELECT:", users);

console.log(
    "TOTAL:",
    db.prepare("SELECT COUNT(*) AS total FROM users").get()
);

console.log(
    "Jumlah user setelah registrasi:",
    database.db.prepare(
        "SELECT COUNT(*) AS total FROM users"
    ).get()
);

console.log("DB FILE AKTIF:", 
    db.prepare("PRAGMA database_list").all()
);

console.log("DB OBJECT:", db);

console.log("TOTAL USER:", 
    db.prepare("SELECT COUNT(*) AS total FROM users").get()
);

db.close();