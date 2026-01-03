// import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import styles from "@/template/DashboardPage.module.css"

// import { getServerSession } from "next-auth"
// import connectDB from "@/utils/connectDB"
// import User from "@/models/User"

async function DashboardPage({createdAt}) {
  const date = new Date(createdAt).toLocaleDateString("fa-IR",{
    year:"numeric",
    month:"long",
    day:"numeric"
  })
  // const session = await getServerSession(authOptions)
  // let createdAtLabel = "—"

  // if (session && session.user && session.user.email) {
  //   try {
  //     await connectDB()
  //     const user = await User.findOne({ email: session.user.email }).lean()
  //     if (user && user.createdAt) {
  //       // format to Persian date string
  //       createdAtLabel = new Date(user.createdAt).toLocaleDateString("fa-IR", {
  //         year: "numeric",
  //         month: "long",
  //         day: "numeric",
  //       })
  //     }
  //   } catch (err) {
  //     console.error("Failed to load user createdAt:", err)
  //   }
  // }

  return (
    <div className={styles.container}>
      <h3>سلام👋</h3>
      <p>آگهی خود را ثبت کنید تا هزاران نفر آن را ببینند</p>
      <div className={styles.createdAt}>
        <p>تاریخ عضویت:</p>
        <span>{date}</span>
      </div>
    </div>
  )
}

export default DashboardPage