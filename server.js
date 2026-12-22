import Fastify from "fastify"
import routes from './routes/web.js'
import cors from '@fastify/cors'
import fastifyJwt from '@fastify/jwt'
const server = Fastify()



await server.register(cors,{

origin:true

})


await server.register(fastifyJwt, {
  secret: process.env.JWT_SECRET,
});


server.register(routes)

server.listen({

port:3000

})


