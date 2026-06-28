import {z} from "zod"

export const CreateUserSchema=z.object({
    username:z.string().min(3,"name must be of 3 char atlest "),
    password:z.string().min(8,"password must be of 8 char minimum"),
    email:z.email("ivalid email adress")

})
export type CreateUserSchemaType=z.infer<typeof CreateUserSchema>