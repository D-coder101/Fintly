import { Link as ScrollLink } from "react-scroll";
import Button from "./Button";

interface DropdownProps {
  links: string[];
  onDropdown: () => void;
  isDropdownOpen: boolean;
}

function DropDown({ links, onDropdown, isDropdownOpen }: DropdownProps) {
  return (
    <ul
      className={`absolute w-full font-medium overflow-hidden transition-all duration-300 ease-in-out shadow-2xl bg-white rounded-b-2xl ${isDropdownOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}
    >
      {links.map((link) => (
        <li key={link} className=" border-b first:border-t border-gray-200">
          <ScrollLink
            onClick={onDropdown}
            to={link}
            smooth
            spy
            duration={300}
            hashSpy={true}
            className="cursor-pointer hover:text-violet-500 block px-4 py-3 capitalize"
            activeClass="text-violet-700"
          >
            {link}
          </ScrollLink>
        </li>
      ))}
      <li className="px-4 py-3 border-b border-gray-200" onClick={onDropdown}>
        {/* <ScrollLink to="top" smooth spy duration={300} className="block"> */}
        Login
        {/* </ScrollLink> */}
      </li>

      <li className="px-4 py-3" onClick={onDropdown}>
        <Button size="md" className="hover:-translate-y-0.5 px-4 py-3 w-full">
          Sign up
        </Button>
      </li>
    </ul>
  );
}

export default DropDown;

// <ScrollLink
//   onClick={onDropdown}
//   to={link}
//   smooth
//   spy
//   duration={300}
//   hashSpy={true}
//   className="cursor-pointer hover:text-violet-500 block px-4 py-3 capitalize"
//   activeClass="text-violet-700"
// >
//   {link}
// </ScrollLink>
