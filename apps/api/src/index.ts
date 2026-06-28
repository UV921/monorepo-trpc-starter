import express from "express";
//import {CreateUserSchemaType}  from "@mcaly/utils"
import {createExpressMiddleware} from "@trpc/server/adapters/express"
import {appRouter} from "@mcaly/trpc"
import cors from "cors";

const app=express()
const port =3001
app.use(cors())
app.use(express.json())


app.use("/trpc",
    createExpressMiddleware({
        router:appRouter,


    })
)

// app.get("/",(req,res)=>{
//     return res.json({
//         mesaage:"hello peers"
//     })

// })
app.listen(port,()=>{
    console.log(`server running on the ${port}`)
})

