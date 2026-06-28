import {createTRPCReact, CreateTRPCReact} from "@trpc/react-query"
import type { AppRouter } from "@mcaly/trpc"

export const trpc =createTRPCReact<AppRouter>();