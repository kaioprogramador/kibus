import { sql } from "../database/db.js";
import { hash, randomUUID, sign } from 'node:crypto';
import bcrypt from 'bcrypt';
import { type } from "node:os";
import { format } from "node:path";
import { kMaxLength } from "node:buffer";
import { validate_user_create, validate_user_login, verificarToken } from '../middleware/authorization.js';


import fastifyJwt from "@fastify/jwt";
import { request } from "node:http";


export default async function routes(server) {

    //area de mildware



    //usuarios


    server.get('/users/', { onRequest: verificarToken }, async (request, reply) => {
 
        const consult = await sql`SELECT uuid,name,email,description,password FROM users LIMIT 100`

        if (consult.length > 0) {
            return reply.status(200).send({
                message: consult,
            })
        }

        return reply.status(404).send({
            message: 'nenhum usuario encontrado'
        })
    });


    server.post('/users/register', { schema: validate_user_create }, async (request, reply) => {
        const { name, email, password } = request.body




        if (!name || !email || !password) {
            return reply.status(400).send({
                erro: "preencha todos os dados obrigátorios"
            })
        }


        const salt = Number(process.env.CUSTO_COMPUTACIONAL);

        const password_hash = await bcrypt.hash(password, salt);
        console.log('hash gerado:', password_hash)

        try {

            const uuid = randomUUID();

            const newuser = await sql`INSERT INTO users (uuid, name, email, password) VALUES (${uuid},${name}, ${email}, ${password_hash})`



            return reply.status(201).send({
                message: "dado criado com sucesso",
                data: newuser
            })

        } catch (erro) {
            console.log(erro)
        }


    });


    server.post('/users/login', { schema: validate_user_login }, async (request, reply) => {

        const { email, password } = request.body

        const [user] = await sql`SELECT * FROM users WHERE email = ${email}`

        if (!user) {
            return reply.status(401).send({ error: 'usuario  ou senhas invalido' })
        }

        const verific = bcrypt.compare(password, user.password)

        if (!verific) {
            return reply.status(401).send({ error: 'usuario  ou ssdsdsenha invalido' })
        }

        const token = await reply.jwtSign(
            {
                name: user.name,
            },
            {
                sign: {
                    sub: String(user.id),
                    expiresIn: '1d',
                },
            }
        );

        return reply.status(200).send({

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token,
        });




    });


    server.post('/users/dashboard', { onRequest: verificarToken }, async (request, reply) => {

    });



    server.get('/products/get', { onRequest: verificarToken}, async (request,reply) => {




    })
}





