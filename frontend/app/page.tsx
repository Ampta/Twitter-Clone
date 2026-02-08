import { BiHomeAlt2 } from "react-icons/bi";
import { BsBell, BsBookmark, BsMailbox, BsPerson, BsThreeDots, BsTwitter } from "react-icons/bs"
import { FaHashtag } from "react-icons/fa";
import { Inter } from "next/font/google";
import FeedCard from "@/components/FeedCard";

interface ITwitterSidebar {
  title: string;
  icon: React.ReactNode;

}

const sidebarMenuItems: ITwitterSidebar[] = [
  {
    title: "Home",
    icon: <BiHomeAlt2 />,
  },
  {
    title: "Explore",
    icon: <FaHashtag />,
  },
  {
    title: "Notifications",
    icon: <BsBell />,
  },
  {
    title: "Messages",
    icon: <BsMailbox />,
  },
  {
    title: "Bookmarks",
    icon: <BsBookmark />,
  },
  {
    title: "Profile",
    icon: <BsPerson />,
  },
  {
    title: "More",
    icon: <BsThreeDots />,
  },
]

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className={inter.className}>
      <div className="grid grid-cols-12 h-screen w-screen px-40">

        {/* Left Sidebar */}
        <div className="col-span-3 px-4">
          <div className="text-4xl h-fit w-fit hover:bg-gray-800 rounded-full p-4 cursor-pointer transition-all duration-200">
            <BsTwitter />
          </div>
          <div>
            <ul className="font-semibold">
              {sidebarMenuItems.map((item) => (
                <li className="flex items-center gap-4 hover:bg-gray-800 rounded-full px-5 py-2 cursor-pointer transition-all duration-200 w-fit" key={item.title}>
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 px-6">
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-full cursor-pointer transition-all duration-200">
                Tweet
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-6 border-l border-r border-gray-700">
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />

        </div>

        {/* Right Sidebar */}
        <div className="col-span-3"></div>
      </div>
    </div>
  );
}
