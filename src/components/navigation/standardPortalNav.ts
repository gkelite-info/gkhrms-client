import {
  House,
  UserCircle,
  CheckCircle,
  ChatTeardropText,
  CurrencyCircleDollar,
  Laptop,
  Folder,
  ChartBar,
} from "phosphor-react"
import { ReusableSidebarItem } from "../../../reusableComponents/ReusableSidebar"
import { WorkHubTableIcon } from "../../app/(main)/chairman/components/WorkHubTableIcon"

export function createStandardPortalNavItems(
  basePath: string
): ReusableSidebarItem[] {
  return [
    { label: "Home", href: basePath, icon: House, exact: true },
    { label: "Me", href: `${basePath}/me`, icon: UserCircle },
    { label: "Attendance", href: `${basePath}/attendance`, icon: CheckCircle },
    { label: "Engage", href: `${basePath}/engage`, icon: ChatTeardropText },
    {
      label: "Finance & Payroll",
      href: `${basePath}/finance`,
      icon: CurrencyCircleDollar,
    },
    {
      label: "Work Hub",
      href: `${basePath}/work-hub?tab=work-management`,
      icon: WorkHubTableIcon,
    },
    { label: "Meetings", href: `${basePath}/meetings`, icon: Laptop },
    { label: "Drive", href: `${basePath}/drive`, icon: Folder },
    { label: "Performance", href: `${basePath}/performance`, icon: ChartBar },
  ]
}
