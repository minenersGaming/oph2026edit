
import { auth, signIn, signOut } from "@/auth"
 
export default async function SignIn() {
    const session = await auth();
    console.log(session);
    const user = session?.user;
    

  return user ? 
    (
        <>
        <h1>Welcome, {user.name}</h1>
        <form action={async () => {
            "use server"
            await signOut()
        }}>
            <button>Sign Out</button>
        </form>
        </>
    )
    :
    (
        <>
        <h1>Please Sign In</h1>
        <form action={async () => {
            "use server"
            await signIn("google")
        }}>
            <button>Sign In with Google</button>
        </form>
        </>
  )
}