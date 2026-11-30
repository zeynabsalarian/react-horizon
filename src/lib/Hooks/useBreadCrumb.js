import { useLocation } from "react-router";

const useBreadCrumb = () => {
  const location = useLocation();
  const pathName = location.pathname;

  return { pathName };
};

export default useBreadCrumb;
