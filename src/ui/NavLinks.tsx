import { useEffect, useState } from "react";

const links = ["product", "features", "pricing", "testimonies"];

export default function NavLinks() {
  const [activeLink, setActiveLink] = useState<string | null>(null);

  //observer to activate style for active menu
  useEffect(() => {
    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: "0px",
      threshold: 0.4,
    };

    const navObserver = new IntersectionObserver((entries) => {
      const [entry] = entries;

      //early return if element is not intersecting
      if (!entry.isIntersecting) return;

      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    }, options);

    links.forEach((link) => {
      const element = document.getElementById(link);
      if (element) navObserver.observe(element);
    });

    //clean up function
    return () => navObserver.disconnect();
  }, []);

  return (
    <nav>
      <ul className="flex-center gap-x-5 lg:gap-x-10 hidden md:flex">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link}`}
              className={`${activeLink === link ? "text-violet-800" : "hover:text-violet-500"} cursor-pointer capitalize font-medium `}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

//  <li key={link.path}>
//             <ScrollLink
//               to={link.path}
//               smooth
//               spy
//               duration={300}
//               hashSpy={true}
//               className="cursor-pointer font-medium hover:text-violet-500"
//               activeClass="text-violet-700"
//             >
//               {link.label}
//             </ScrollLink>
//           </li>
