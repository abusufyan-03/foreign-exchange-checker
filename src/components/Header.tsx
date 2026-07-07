import logo from "../assets/images/logo.svg";
export function Header() {
  return (
    <header className="flex justify-between items-center p-4 ">
      {/* Logo container */}
      <div className="">
        <img src={logo} alt="logo" />
      </div>
      {/* info text */}
      <div>
        <h2 className="text-neutral-200 text-xs">55 CURRENCIES · EOD · ECB DATA</h2>
      </div>
    </header>
  );
}
