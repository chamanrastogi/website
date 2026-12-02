import * as Icon from "@phosphor-icons/react/dist/ssr";

const TopNav = () => {
  return (
    
<div className="bg-slate-600">
  <div className="container mx-auto px-4 flex items-center justify-between h-[44px]">

    {/* Left Block */}
    <div className="left-block flex items-center gap-6">

      <div className="location flex items-center gap-2 max-lg:hidden">
        <Icon.MapPin className="text-white text-xl shrink-0" />
        <span className="caption1 text-white">
          120 apck avenu
        </span>
      </div>

      <div className="mail flex items-center gap-2">
        <Icon.Envelope className="text-white text-xl shrink-0" />
        <span className="caption1 text-white">
          test@gmail.com
        </span>
      </div>

    </div>

    {/* Right Block */}
   <div className="right-block flex items-center gap-5">

  {/* Divider */}
  <div className="line h-6 w-px bg-slate-400 max-sm:hidden"></div>

  {/* Social Icons */}
  <div className="list-social flex items-center gap-3 max-sm:hidden">

    <a href="#" aria-label="Facebook"
      className="text-white hover:text-blue-300 transition">
      <Icon.FacebookLogo size={18} weight="fill" />
    </a>

    <a href="#" aria-label="Instagram"
      className="text-white hover:text-pink-300 transition">
      <Icon.InstagramLogo size={18} weight="fill" />
    </a>

    <a href="#" aria-label="Twitter"
      className="text-white hover:text-sky-300 transition">
      <Icon.XLogo size={18} weight="bold" />
    </a>

    <a href="#" aria-label="LinkedIn"
      className="text-white hover:text-blue-300 transition">
      <Icon.LinkedinLogo size={18} weight="fill" />
    </a>

    <a href="#" aria-label="YouTube"
      className="text-white hover:text-red-400 transition">
      <Icon.YoutubeLogo size={18} weight="fill" />
    </a>

  </div>

</div>

  </div>
</div>

  );
};

export default TopNav;
