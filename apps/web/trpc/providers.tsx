"use client"
import React, { useState } from "react";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query"
import {httpBatchLink} from "@trpc/react-query"
import { trpc } from "./trpc";


export function Provider({children}:{children:React.ReactNode}){
    const [queryClient]=useState(()=>new QueryClient)
    const [trpcClient]=useState(()=>trpc.createClient({
        links:[
            httpBatchLink({
                url:"http://localhost:3001/trpc",
            })
        ]
    }))
    return (
        <QueryClientProvider client={queryClient}>
        <trpc.Provider client={trpcClient} queryClient={queryClient}>{children}</trpc.Provider></QueryClientProvider>
    )


}