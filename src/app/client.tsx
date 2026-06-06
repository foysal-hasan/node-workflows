"use client"

import { useTRPC } from "@/trpc/client"
import { useQuery, useSuspenseQuery } from "@tanstack/react-query"

export default function Client(){
    const trpc = useTRPC()
    const { data: users} = useSuspenseQuery(trpc.getUsers.queryOptions())
    return <h1>{JSON.stringify(users)}</h1>
}