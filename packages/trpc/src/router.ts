import { publicProcedure ,router} from "./trpc.js";

export const appRouter=router({
    health:publicProcedure.query(()=>{
        return {
            message:"heelo i am from trpc and m working"
        }
    })
})
export type AppRouter=typeof appRouter;