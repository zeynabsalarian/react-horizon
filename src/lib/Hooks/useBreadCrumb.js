import { useMatches } from "react-router";

const useBreadCrumb = () => {
  const matches = useMatches();

  const breadcrumbs = matches
    .filter((match) => match.handle?.breadcrumb)
    .map((match) => ({
      title: match.handle.breadcrumb,
      path: match.pathname,
    }));

  return { breadcrumbs };
};

export default useBreadCrumb;
