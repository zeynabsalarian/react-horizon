import { BiLogOut } from "react-icons/bi";
import { FaUser, FaUserAlt } from "react-icons/fa";
import { IoMdHome, IoMdLock } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { RiBarChartFill } from "react-icons/ri";
import { TbTableFilled } from "react-icons/tb";

export const links = [
  {
    id: 1,
    title: "Dashboard",
    icon: <IoMdHome />,
    href: "/",
  },
  {
    id: 2,
    title: "NFT Marketplace",
    icon: <MdOutlineShoppingCart />,
    href: "/NFT-Marketplace",
  },
  {
    id: 3,
    title: "Tables",
    icon: <RiBarChartFill />,
    href: "/table",
  },
  {
    id: 4,
    title: "Kanban",
    icon: <TbTableFilled />,
    href: "/Kanban",
  },
  {
    id: 5,
    title: "Profile",
    icon: <FaUser />,
    href: "/Profile",
  },
  // {
  //   id: 6,
  //   title: "Sign In",
  //   icon: <IoMdLock />,
  //   href: "/login",
  // },
  // {
  //   id: 7,
  //   title: "Log Out",
  //   icon: <BiLogOut />,
  //   href: "/login",
  // },
];
