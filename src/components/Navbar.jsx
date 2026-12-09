import { navLists } from "../constants";
import { appleImg, bagImg, searchImg } from "../utils";

function Navbar() {
  return (
    <header className="sticky flex w-full items-center justify-between px-5 py-5 sm:px-10">
      <nav className="screen-max-width flex w-full">
        <img src={appleImg} alt="Apple Logo" width={14} height={18} />
        <div className="flex flex-1 justify-center max-sm:hidden">
          {navLists.map((navItem) => (
            <div
              className="text-gray cursor-pointer px-5! text-sm transition-all hover:text-white"
              key={navItem}
            >
              {navItem}
            </div>
          ))}
        </div>
        <div className="flex items-baseline gap-7 max-sm:flex-1 max-sm:justify-end">
          <img src={searchImg} alt="search" width={10} height={18} />
          <img src={bagImg} alt="store" width={10} height={18} />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
