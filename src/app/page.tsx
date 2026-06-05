import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";

export default async function Home() {
  const users = await prisma.user.findMany()
  return (
   <div className="justify-center min-h-screen min-w-screen items-center flex">
    {JSON.stringify(users)}
   </div> 
  );
}
