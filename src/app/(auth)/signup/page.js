import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import SignupRouter from "@/components/template/SignupPage";

export default async function Signup() {
  const session = await getServerSession(authOptions)
if(session) redirect("/")
  return <SignupRouter />;
}




