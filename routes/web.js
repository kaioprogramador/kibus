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


        const salt = Number(process.env.CUSTO_COMPUTACIONAL);

        const password_hash = await bcrypt.hash(password, salt);

        try {

            const uuid = randomUUID();

            const {verific_email} = await sql`SELECT email FROM users WHERE email=${email}`
            if (verific_email) {


                  return reply.status(409).send({
                    message: "email existente",

                })

            } else {

              
                const newuser = await sql`INSERT INTO users (uuid, name, email, password) VALUES (${uuid},${name}, ${email}, ${password_hash})`

                return reply.status(201).send({
                    message: "dado criado com sucesso",

                })



            }



        } catch (erro) {
            console.log(erro)
        }


    });


    server.post('/users/login', { schema: validate_user_login }, async (request, reply) => {

        const { email, password } = request.body

        const [user] = await sql`SELECT uuid, name, email, password, description FROM users WHERE email = ${email}`

        if (!user) {
            return reply.status(401).send({ error: 'usuario  ou senhas invalido' })
        }

        const verific = await bcrypt.compare(password, user.password)

        if (!verific) {
            return reply.status(401).send({ error: 'usuario  ou senha invalido' })
        }

        const token = await reply.jwtSign(
            {
                name: user.name,
                description: user.description
            },
            {
                sign: {
                    sub: String(user.uuid),
                    expiresIn: '1d',
                },
            }
        );

        return reply.status(200).send({

            user: {
                id: user.uuid,
                name: user.name,
                email: user.email,
                description: user.description
            },
            token,
        });




    });


    server.post('/users/dashboard', { onRequest: verificarToken }, async (request, reply) => {

    });



    server.get('/products/get', { onRequest: verificarToken }, async (request, reply) => {




    })
}





