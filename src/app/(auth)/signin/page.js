import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import SigninPage from "@/components/template/SigninPage";


export default async function SigninRoute() {
  const session = await getServerSession(authOptions);
  if(session) redirect("/")
  return <SigninPage />;
}



