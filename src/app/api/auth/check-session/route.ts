import { auth } from "@/lib/auth";
 
 export async function GET(req: Request) {
   const session = await auth.api.getSession({
     headers: req.headers,
   });
 
   if (!session) {
     return new Response("Unauthorized", { status: 401 });
   }
 
   return new Response("OK", { status: 200 });
 } 
