import { LeetcodeCalendar, LeetcodeProfileInfo, LeetcodeRecentSubmissions } from "@/app/actions/action"
import AboutInfo from "./info"


export async function AboutPage() {
  // A LeetCode outage must not take the whole page down.
  const leetcodeProfile = await LeetcodeProfileInfo("RayuduBharani").catch(() => null)
  const recentSubmissions = await LeetcodeRecentSubmissions("RayuduBharani").catch(() => [])
  const calendar = await LeetcodeCalendar("RayuduBharani")
  return (
    <div className="container mx-auto sm:px-4 sm:max-w-4xl py-10 overflow-x-hidden">
      <AboutInfo leetcodeProfileInfo={leetcodeProfile} recentSubmissions={recentSubmissions} calendar={calendar} />
    </div>
  )
}