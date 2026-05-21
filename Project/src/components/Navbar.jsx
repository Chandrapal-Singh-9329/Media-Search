import React from "react";
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-10  py-6 bg-[var(--c1)]">
      <Link to='/' className="font-medium text-2xl">MediaSearch</Link>

      <div className="flex gap-5 items-center">
        <Link
          className="text-base font-medium active:scale-95 bg-[var(--c4)]
            text-[var(--c1)] rounded px-4 py-2"
            to="/"
        >
          Search
        </Link>
        <Link
          className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2"
          to="/collection"
        >
          Collections
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
