function SvgDesign() {
  return (
    <>
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="hidden md:block absolute -top-40 left-0 w-full h-45 fill-indigo-900"
      >
        <path
          d="M0 105
       C260 190 420 165 660 145
       C900 120 1120 70 1440 130
       L1440 180
       L0 180 Z"
        />
      </svg>

      <svg
        viewBox="0 0 375 100"
        preserveAspectRatio="none"
        className="md:hidden absolute -top-20  left-0 w-full h-25"
      >
        <path
          d="M0 55
       C90 100 180 85 250 65
       C300 50 340 35 365 60
       L375 100 L0 100 Z"
          className="fill-indigo-900"
        />
      </svg>
    </>
  );
}
export default SvgDesign;
