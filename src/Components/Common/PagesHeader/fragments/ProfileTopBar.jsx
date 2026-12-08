import SearchBox from "./SearchBox";
import Notifications from "./Notifications";
import ThemeHandler from "./ThemeHandler";
import Info from "./Info";
import Profile from "./Profile";
const ProfileTopBar = () => {
  return (
    <div className="flex items-center justify-between gap-3 bg-white dark:bg-gray-500 w-105.5 h-15.25 rounded-full p-2.5">
      <SearchBox />
      <Notifications />
      <ThemeHandler />
      <Info />
      <Profile />
    </div>
  );
};

export default ProfileTopBar;
