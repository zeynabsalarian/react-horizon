import { links } from "../../../../../data/links";
import NavItem from "../NavItem";
const index = () => {
  return (
    <div className="flex flex-col ps-7.75 pt-9.5 space-y-4">
      {links.map((link) => (
        <NavItem
          key={link.id}
          title={link.title}
          href={link.href}
          icon={link.icon}
        />
      ))}
    </div>
  );
};

export default index;
