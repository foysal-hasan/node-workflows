import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import Client from "./client";
import { getQueryClient, trpc } from "@/trpc/server";
import { Suspense } from "react";

export default function Home() {
  const queryClient = getQueryClient()
  void queryClient.prefetchQuery(trpc.getUsers.queryOptions())
  
  return (
   <div className="justify-center min-h-screen min-w-screen items-center flex">
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Client/>
      </Suspense>
    </HydrationBoundary>
   </div> 
  );
}
