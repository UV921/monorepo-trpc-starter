"use client"
import { trpc } from "@/trpc/trpc"
export default function  Health(){
    const trpcquery=trpc.health.useQuery();
    console.log(trpcquery)
    return (
        <h1>hey this is health route</h1>
    )

}