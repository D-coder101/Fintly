// import { Link } from "react-scroll";

export default function Logo() {
  return (
    <a href="#" className="cursor-pointer flex items-center space-x-2">
      <img src="/logo.png" alt="fintly logo" className="" />
      <p className="font-trade-wind text-violet-800 text-xl font-extrabold">
        Fintly
      </p>
    </a>
  );
}

// <Link
//     to="top"
//     smooth
//     spy
//     duration={300}
//     className="cursor-pointer flex items-center space-x-2"
//   >
//     <img src="/logo.png" alt="fintly logo" className="" />
//     <p className="font-trade-wind text-violet-800 text-xl font-extrabold">
//       Fintly
//     </p>
//   </Link>
