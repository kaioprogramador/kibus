import { sql } from "./db.js";


await sql`CREATE TABLE users (
    UUID VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    role VARCHAR(255) ,
    description TEXT,
    tel VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL



)
    



`

