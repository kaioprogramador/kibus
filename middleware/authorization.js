

 export const validate_user_create = {

            body : {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                    name : { type: 'string', minLength:3 },
                    email : { type: 'string', format: 'email' },
                    password : { type: 'string', minLength:8 },
                    description : {type: 'string', maxLength: 255}
                },
                additionalProperties: false 
            }
        }


         export const validate_user_login = {

            body : {
                type: 'object',
                required: [ 'email', 'password'],
                properties: {
                    email : { type: 'string', format: 'email' },
                    password : { type: 'string', minLength:8 },
                },
                additionalProperties: false
                
            }
        }

        export const validate_user_update = {

            body : {
                type: 'object',
                properties: {
                    name : { type: 'string', minLength:3},
                    email : { type: 'string', format: 'email' },
                    description : { type: 'string'},
                    uiid : { type: 'string', format: 'uuid'},
                   
                },
                additionalProperties: false
                
            }
        }
           


         
export async function verificarToken(request, reply) {

    try {

        await request.jwtVerify();


    } catch(err){

        return reply.status(401).send({error: 'acesso negado, token não fornecido ou invalido'});

    }
    

}
