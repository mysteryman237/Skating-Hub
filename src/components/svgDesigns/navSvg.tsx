

function NavSvg(){

    return(<>
    <svg
  viewBox="0 0 375 100"
  preserveAspectRatio="none"
  className="absolute md:hidden top-8 left-0 w-full h-14 fill-indigo-900 -z-5 "
>
  <path
    d="M0 55
       C70 95 130 100 190 85
       C260 65 310 40 375 60
       L375 0
       L0 0 Z"
  />
</svg>

<svg 
className="hidden md:block absolute top-0 w-full -z-5 h-37.5 fill-indigo-900/80 " 
viewBox="0 0 1440 180"
 preserveAspectRatio="none" >
    <path
    d="M0 105
       C260 190 420 165 650 145
       C900 120 1120 70 1440 130
       L1440 0
       L0 0 Z"
  />
     </svg>
    </>)
}
export default NavSvg