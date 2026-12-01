import { Link } from "react-router";
import useBreadCrumb from "../../../lib/Hooks/useBreadCrumb";

const index = () => {
  const { breadcrumbs } = useBreadCrumb();

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex gap-1 items-center justify-start text-breadcrumb text-sm">
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <>
              <li
                key={item.title}
                className="flex gap-0.5 justify-start items-center"
              >
                {isLast ? (
                  <span>{item.title}</span>
                ) : (
                  <Link to={item.path}>{item.title}</Link>
                )}
                {!isLast && <span>/</span>}
              </li>
            </>
          );
        })}
      </ol>
    </nav>
  );
};

export default index;
