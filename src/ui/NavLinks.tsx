import { Link as ScrollLink } from "react-scroll";

const links = [
  { label: "Product", path: "product" },
  { label: "Features", path: "features" },
  { label: "Pricing", path: "pricing" },
  { label: "Testimonies", path: "testimonies" },
];

export default function NavLinks() {
  return (
    <nav>
      <ul className="flex-center gap-x-5 lg:gap-x-10 hidden md:flex">
        {links.map((link) => (
          <li key={link.path}>
            <ScrollLink
              to={link.path}
              smooth
              spy
              duration={300}
              hashSpy={true}
              className="cursor-pointer font-medium hover:text-violet-500"
              activeClass="text-violet-700"
            >
              {link.label}
            </ScrollLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
