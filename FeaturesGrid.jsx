import minimalPlasticImage from "../assets/minimalplasticparts.png";
import heavydutysteelbody from "../assets/heavydutysteelbody.png";
import governmentCertImage from "../assets/govt certified.png";
import weight200 from "../assets/weight200.png";
import HCD from "../assets/hcd2.png"; 
import bluetoothIcon from "../assets/bluetooth.svg"; 
import powerIcon from "../assets/power.svg"; 
import wifiIcon from "../assets/wifi.svg";
import batteryIcon from "../assets/battery.svg";  

const FeaturesGrid = () => {
  return (
    <div className="w-full bg-[#101010] flex justify-center">

      {/* ============================================= */}
      {/* DESKTOP VIEW (xl and above) */}
      {/* ============================================= */}
      <div className="hidden xl:block" style={{padding: 0 }}>
        {/* Full screen dark background */}
        <div className="w-screen min-h-[824px] bg-[#101010] flex justify-center">
          
          {/* Content container with proper spacing from edges */}
          <div className="w-full min-h-[824px] pt-[71px] 2xl:pl-[35px] 2xl:pr-[55px] xl:px-[35px] pb-[85px]">
            
            {/* Dark gray inner container with proper margin from background */}
            <div className="flex flex-col gap-[30px] p-[30px] rounded-[26px] bg-[#101010] w-full">
              
              {/* ========== ROW 1 ========== */}
              <div className="grid grid-cols-[2.1fr_1fr_1fr] gap-[30px] w-full">
                
                {/* Column 1 - 200kg Capacity */}
                <div className="h-[325px] rounded-[20px] bg-[#E9FE37] relative overflow-hidden">
                  <div className="absolute left-[27px] top-[60px] text-white font-inter text-[96px] font-bold leading-none">
                    200kg
                  </div>
                  <div className="absolute left-[32px] bottom-[75px] text-black font-inter text-[20px] font-semibold leading-normal max-w-[500px]">
                    200kg Weight Capacity
                  </div>
                  <div className="absolute left-[32px] bottom-[48px] text-black font-inter text-[16px] font-semibold leading-normal max-w-[500px]">
                    Carry up to 200 kg with multiple cargo zones.
                  </div>
                  <div className="absolute -right-[300px] -top-[40px] transform -translate-x-1/2">
                    <img 
                      src={weight200} 
                      alt="Minimal Plastic Parts"
                      className="w-[327.606px] h-[327.606px] object-cover"
                    />
                  </div>
                </div>

                {/* Column 2 - Durability */}
                <div className="h-[325px] rounded-[20px] bg-[#191919] relative overflow-clip">
                  {/* Image on left side - full display */}
                  <div className="absolute left-0 top-0 h-full">
                    <img 
                      src={heavydutysteelbody} 
                      alt="Heavy Duty Steel Body"
                      className="object-cover w-[230px] h-[192px]"
                    />
                  </div>
                  
                  {/* Content area - starting from middle of image */}
                  <div className="absolute left-1/2 top-0 right-0 bottom-0 pl-4">
                    {/* Strength Circle - SEPARATE */}
                    <div className="absolute top-[45.6px] left-[-72.6px]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                        <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                      </svg>
                    </div>

                    {/* Strength Line - SEPARATE */}
                    <div className="absolute top-[32.6px] left-[-58.6px]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="107" height="27" viewBox="0 0 107 27" fill="none">
                        <path d="M1 21.7059L64 25L106.5 1" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                      </svg>
                    </div>

                    {/* Strength Badge - SEPARATE */}
                    <div className="absolute top-[15px] left-[48px]">
                      <div className="inline-flex px-[10px] py-[5px] justify-center items-center gap-[10px] rounded-[30px] border-[0.5px] border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                        <span className="text-[#E9FE37] font-poppins text-[14px] font-normal">Strength</span>
                      </div>
                    </div>

                    {/* Durability Circle - SEPARATE */}
                    <div className="absolute top-[100px] left-[-72.6px]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                        <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                      </svg>
                    </div>

                    {/* Durability Line - SEPARATE */}
                    <div className="absolute top-[90px] left-[-58.6px]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="19" viewBox="0 0 86 16" fill="none">
                        <path d="M1 12.7059L47.7883 2L85 15" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                      </svg>
                    </div>

                    {/* Durability Badge - SEPARATE */}
                    <div className="absolute top-[95px] left-[35px]">
                      <div className="inline-flex px-[10px] py-[5px] justify-center items-center gap-[10px] rounded-[30px] border-[0.5px] border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                        <span className="text-[#E9FE37] font-poppins text-[14px] font-normal">Durability</span>
                      </div>
                    </div>
                  </div>

                  {/* Dotted lines */}
                  <div className="absolute top-[191.5px] left-[160px] flex flex-col gap-[10px]">
                    <div className="w-[166.027px] border-b border-dashed border-[#353535]"></div>
                    <div className="w-[166.027px] border-b border-dashed ml-[20px] border-[#353535]"></div>
                    <div className="w-[166.027px] border-b border-dashed ml-[40px] border-[#353535]"></div>
                  </div>

                  {/* Text content below the image area */}
                  <div className="absolute left-[21px] bottom-[64px] text-white font-inter text-[20px] font-bold leading-normal">
                    Heavy-Duty Steel Body
                  </div>
                  <div className="absolute left-[21px] bottom-[19px] text-white font-inter text-[16px] font-normal leading-normal w-[250px]">
                    Reinforced for maximum durability and long-lasting use.
                  </div>
                </div>

                {/* Column 3 - Minimal Plastic */}
                <div className="h-[325px] rounded-[20px] relative overflow-hidden">
                  <img 
                    src={minimalPlasticImage} 
                    alt="Minimal Plastic Parts"
                    className="w-full h-full object-cover scale-125"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                  <div className="absolute left-[20px] bottom-[70px] text-white font-inter text-[20px] font-bold leading-normal z-10">
                    Minimal Plastic Parts
                  </div>
                  <div className="absolute left-[20px] bottom-[23px] text-white font-inter text-[16px] font-normal leading-normal w-[250px] z-10">
                    Built to reduce breakage and maintenance hassle
                  </div>
                </div>
              </div>

              {/* ========== ROW 2 ========== */}
              <div className="grid grid-cols-[1fr_1fr_2.1fr] gap-[30px] w-full">
                
                {/* Column 1 - IoT Enabled */}
                <div className="h-[325px] rounded-[20px] bg-[#191919] relative overflow-hidden flex flex-col items-center">
  
                  {/* IoT Diagram Container */}
                  <div className="relative w-full h-[215px] flex items-center justify-center">
                    
                    {/* Outer circles */}
                    <div className="absolute">
                      <svg xmlns="http://www.w3.org/2000/svg" width="248" height="236" viewBox="0 0 248 236" fill="none">
                        <circle opacity="0.4" cx="124.2" cy="111.8" r="122.98" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute">
                      <svg xmlns="http://www.w3.org/2000/svg" width="178" height="178" viewBox="0 0 178 178" fill="none">
                        <circle opacity="0.4" cx="88.9998" cy="89" r="87.7" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute">
                      <svg xmlns="http://www.w3.org/2000/svg" width="126" height="126" viewBox="0 0 126 126" fill="none">
                        <circle opacity="0.4" cx="63" cy="63" r="62.5" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute">
                      <svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90" fill="none">
                        <circle opacity="0.4" cx="45" cy="45" r="44.5" stroke="#474747"/>
                      </svg>
                    </div>

                    {/* Main center circle with glow effect */}
                    <div className="absolute z-10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="218" height="218" viewBox="0 0 218 218" fill="none">
                        <g filter="url(#filter0_diii_245_378)">
                          <circle cx="109" cy="109" r="35" fill="#101010"/>
                          <circle cx="109" cy="109" r="34.5" stroke="url(#paint0_linear_245_378)"/>
                        </g>
                        <defs>
                          <filter id="filter0_diii_245_378" x="0.800003" y="0.800003" width="216.4" height="216.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset/>
                            <feGaussianBlur stdDeviation="36.6"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.913725 0 0 0 0 0.996078 0 0 0 0 0.215686 0 0 0 0.25 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_245_378"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_245_378" result="shape"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="shape" result="effect2_innerShadow_245_378"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="-4"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="effect2_innerShadow_245_378" result="effect3_innerShadow_245_378"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="-11"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.0432692 0 0 0 0 0.0432692 0 0 0 0 0.0432692 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="effect3_innerShadow_245_378" result="effect4_innerShadow_245_378"/>
                          </filter>
                          <linearGradient id="paint0_linear_245_378" x1="109" y1="74" x2="109" y2="144" gradientUnits="userSpaceOnUse">
                            <stop/>
                            <stop offset="1" stopColor="#666666"/>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* HCD Image in center */}
                    <div className="absolute z-20">
                      <img 
                        src={HCD} 
                        alt="HCD"
                        className="w-[43.2px] h-[43.2px] mix-blend-mode-plus-lighter"
                      />
                    </div>

                    {/* Icons around the circle */}
                    <div className="absolute left-[42px] top-[30px] inline-flex p-[10px] items-center gap-[10px] rounded-[60px] bg-[#3A4747] z-20 drop-shadow-[0_0_17px_rgba(3,133,213,0.3)]">
                      <img src={bluetoothIcon} alt="Bluetooth" className="w-5 h-5"/>
                    </div>

                    <div className="absolute right-[70px] top-[30px] inline-flex p-[5px] items-center gap-[5px] rounded-[50px] bg-[#3A2727] z-20 drop-shadow-[0_0_17px_rgba(217,6,6,0.3)]">
                      <img src={powerIcon} alt="Power" className="w-4 h-4"/>
                    </div>

                    <div className="absolute left-[30px] bottom-[50px] inline-flex p-[10px] items-center gap-[10px] rounded-[50px] bg-[#47473B] z-20 drop-shadow-[0_0_17px_rgba(234,179,8,0.3)]">
                      <img src={wifiIcon} alt="WiFi" className="w-5 h-5"/>
                    </div>

                    <div className="absolute right-[38px] bottom-[50px] inline-flex p-[9px] items-center gap-[9px] rounded-[108px] bg-[#182518] z-20 drop-shadow-[0_0_17px_rgba(23,217,29,0.3)]">
                      <img src={batteryIcon} alt="Battery" className="w-6 h-6"/>
                    </div>

                    {/* New Ellipse at the end */}
                    <div className="absolute">
                      <svg xmlns="http://www.w3.org/2000/svg" width="340" height="320" viewBox="0 0 280 280" fill="none">
                        <circle opacity="0.4" cx="140" cy="140" r="152" stroke="#474747"/>
                      </svg>
                    </div>
                  </div>

                  <div className="absolute left-[20px] bottom-[86px] text-white font-poppins text-[20px] font-bold leading-normal w-[264px]">
                    IoT Enabled
                  </div>
                  <div className="absolute left-[20px] bottom-[20px] text-white font-poppins text-[14px] font-normal leading-normal w-[264px]">
                    Pre-installed connectivity for battery analytics, start/stop, and more. Extra charges apply.
                  </div>
                </div>
                
                {/* Column 2 - Double Battery */}
                <div className="h-[325px] rounded-[20px] bg-[#191919] relative overflow-clip">
                  {/* Vertical dotted lines */}
                  <div className="absolute top-0 bottom-0 left-[21px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[51px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[91px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[121px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[151px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[181px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[211px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[241px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[271px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[301px] w-[1px] h-full opacity-40 border-l border-dashed border-[#474747]"></div>
                  
                  {/* Horizontal dotted lines */}
                  <div className="absolute top-[31px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[61px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[91px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[121px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[151px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[181px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[211px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[241px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[271px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  <div className="absolute top-[301px] left-0 w-full h-[1px] opacity-40 border-t border-dashed border-[#474747]"></div>
                  
                  {/* Battery container */}
                  <div className="absolute top-[34px] left-[43px] w-[70%] h-[171px] rounded-[20px] bg-[#101010] shadow-[inset_0_-2px_4.5px_0_rgba(130,130,130,0.25),inset_0_2px_4.5px_0_rgba(130,130,130,0.25),0_5px_14.2px_0_rgba(0,0,0,0.25)]">
                    
                    {/* First battery connector */}
                    <div className="absolute top-[25.5px] left-[48%] transform -translate-x-[60px] w-[50.01px] h-[4px] bg-white"></div>
                    {/* First battery */}
                    <div className="absolute top-[35px] left-[45%] transform -translate-x-[60px] w-[62px] h-[116px] rounded-[10px] bg-[#182518] shadow-[0_8px_11.2px_0_rgba(0,0,0,0.4),inset_0_-2px_4px_0_rgba(130,130,130,0.25),inset_0_2px_4px_0_rgba(130,130,130,0.25)]">
                      <div className="absolute top-[43px] left-[13px] right-[13px] bottom-[38px]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                          <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                        </svg>
                      </div>
                    </div>
                    
                    {/* Second battery connector */}
                    <div className="absolute top-[25.5px] left-[52%] transform translate-x-[10px] w-[50.01px] h-[4px] bg-white"></div>
                    {/* Second battery */}
                    <div className="absolute top-[35px] left-[50%] transform translate-x-[10px] w-[62px] h-[116px] rounded-[10px] bg-[#182518] shadow-[0_8px_11.2px_0_rgba(0,0,0,0.4),inset_0_-2px_4px_0_rgba(130,130,130,0.25),inset_0_2px_4px_0_rgba(130,130,130,0.25)]">
                      <div className="absolute top-[43px] left-[13px] right-[13px] bottom-[38px]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                          <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                 
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-[220px] text-white font-poppins text-[20px] font-bold leading-normal text-center w-[264px]">
                    Double Battery Option
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[28px] text-white font-poppins text-[14px] font-normal leading-normal text-center w-[264px]">
                    Extend your range with 2 batteries in a secure lockable box.
                  </div>
                </div>

                {/* Column 3 - Government Certified */}
                <div className="h-[325px] rounded-[20px] bg-white relative flex">
                  <div className="flex-1 pl-8 py-14 flex flex-col justify-between">
                    <div className="text-black text-[32px] font-bold leading-normal">
                      Government Certified
                    </div>
                    <div className="text-black font-inter text-[24px] font-normal leading-normal">
                      ICAT certified, fully compliant with regulations.
                    </div>
                  </div>
                  <div className="flex-1 flex items-center justify-center pr-8">
                    <img 
                      src={governmentCertImage} 
                      alt="Government Certified"
                      className="w-[300px] h-[250px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================= */}
      {/* TABLET/LAPTOP VIEW (768px to 1279px) */}
      {/* ============================================= */}
      <div className="hidden md:block xl:hidden w-full">
        {/* Full screen dark background */}
        <div className="w-screen min-h-screen bg-[#101010] flex justify-center py-12">
          <div className="w-full max-w-6xl px-8">
            {/* Dark gray inner container with proper spacing */}
            <div className="flex flex-col gap-8 p-8 rounded-3xl bg-[#101010] w-full">
              
              {/* ========== ROW 1 ========== */}
              <div className="grid grid-cols-2 gap-8 w-full">
                
                {/* Column 1 - 200kg Capacity */}
                <div className="h-80 rounded-2xl bg-[#E9FE37] relative overflow-hidden">
                  <div className="absolute left-6 top-14 text-white font-inter md:text-3xl lg:text-6xl font-bold leading-none">
                    200kg
                  </div>
                  <div className="absolute left-6 bottom-[25%] text-black  text-[22px] font-bold leading-normal">
                    200kg Weight Capacity
                  </div>
                  <div className="absolute left-6 bottom-[10%] text-black font-inter text-base leading-normal">
                    Carry up to 200 kg with multiple cargo zones.
                  </div>
                  <div className="absolute -right-[25%] -top-8">
                    <img 
                      src={weight200} 
                      alt="Weight Capacity"
                      className="w-80 h-80 sm:w-80 sm:h-80 object-cover"
                    />
                  </div>
                </div>

                {/* Column 2 - Durability */}
                <div className="h-80 rounded-2xl bg-[#191919] relative overflow-hidden">
                  {/* Image touching left side */}
                  <div className="absolute left-0 top-0 h-full">
                    <img 
                      src={heavydutysteelbody} 
                      alt="Heavy Duty Steel Body"
                      className="object-cover w-full h-[80%]"
                    />
                  </div>
                  
                  {/* Content area - starting from middle of image */}
                  <div className="absolute left-1/2 top-0 right-0 bottom-0 pl-4">
                    {/* Strength Circle */}
                    <div className="absolute top-[22%] left-[-50%]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                        <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                      </svg>
                    </div>

                    {/* Strength Line */}
                    <div className="absolute top-[20%] left-[-45%]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="80" height="20" viewBox="0 0 107 27" fill="none">
                        <path d="M1 21.7059L64 25L106.5 1" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                      </svg>
                    </div>

                    {/* Strength Badge */}
                    <div className="absolute top-[16%] left-[-13%]">
                      <div className="inline-flex px-3 py-1 justify-center items-center gap-2 rounded-3xl border border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                        <span className="text-[#E9FE37] font-poppins text-sm font-normal">Strength</span>
                      </div>
                    </div>

                    {/* Durability Circle */}
                    <div className="absolute top-[32%] left-[-50%]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                        <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                      </svg>
                    </div>

                    {/* Durability Line */}
                    <div className="absolute top-[30%] left-[-45%]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="70" height="14" viewBox="0 0 86 16" fill="none">
                        <path d="M1 12.7059L47.7883 2L85 15" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                      </svg>
                    </div>

                    {/* Durability Badge */}
                    <div className="absolute top-[30%] left-[-17%]">
                      <div className="inline-flex px-3 py-1 justify-center items-center gap-2 rounded-3xl border border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                        <span className="text-[#E9FE37] font-poppins text-sm font-normal">Durability</span>
                      </div>
                    </div>
                  </div>

                  {/* Dotted lines */}
                  <div className="absolute top-48 left-[50%] right-0 flex flex-col gap-2">
                    <div className="w-full border-b border-dashed border-[#353535]"></div>
                    <div className="w-full border-b border-dashed ml-5 border-[#353535]"></div>
                    <div className="w-full border-b border-dashed ml-[40px] border-[#353535]"></div>
                  </div>

                  <div className="absolute left-4 bottom-[25%] text-white text-lg font-bold leading-normal">
                    Heavy-Duty Steel Body
                  </div>
                  <div className="absolute left-4 bottom-[10%] text-white text-base font-normal leading-normal">
                    Reinforced for maximum durability and long-lasting use.
                  </div>
                </div>
              </div>

              {/* ========== ROW 2 ========== */}
              <div className="grid grid-cols-2 gap-8 w-full">
                
                {/* Column 1 - Minimal Plastic */}
                <div className="h-80 rounded-2xl relative overflow-hidden">
                  <img 
                    src={minimalPlasticImage} 
                    alt="Minimal Plastic Parts"
                    className="w-full h-full object-cover scale-125"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                  <div className="absolute left-5 bottom-[21%] text-white font-inter text-lg font-bold leading-normal z-10">
                    Minimal Plastic Parts
                  </div>
                  <div className="absolute left-5 bottom-[6%] text-white font-inter text-base font-normal leading-normal z-10">
                    Built to reduce breakage and maintenance hassle
                  </div>
                </div>

                {/* Column 2 - IoT Enabled */}
                <div className="h-80 rounded-2xl bg-[#191919] relative overflow-hidden flex flex-col items-center">
                  <div className="relative w-full h-full flex items-center justify-center -mt-10">
                    
                    {/* Outer circles */}
                    <div className="absolute flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="0 0 260 260" fill="none">
                        <circle opacity="0.4" cx="130" cy="130" r="129" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none">
                        <circle opacity="0.4" cx="110" cy="110" r="109" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none">
                        <circle opacity="0.4" cx="90" cy="90" r="89" stroke="#474747"/>
                      </svg>
                    </div>
                    
                    <div className="absolute flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140" fill="none">
                        <circle opacity="0.4" cx="70" cy="70" r="69" stroke="#474747"/>
                      </svg>
                    </div>

                    {/* Main center circle with larger dark ellipse and enhanced glow */}
                    <div className="absolute z-10 flex items-center justify-center -mt-6">
                      <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 218 218" fill="none">
                        <g filter="url(#filter0_diii_245_378)">
                          <circle cx="109" cy="109" r="55" fill="#101010"/>
                          <circle cx="109" cy="109" r="54.5" stroke="url(#paint0_linear_245_378)"/>
                        </g>
                        <defs>
                          <filter id="filter0_diii_245_378" x="0.800003" y="0.800003" width="216.4" height="216.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset/>
                            <feGaussianBlur stdDeviation="56.6"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.913725 0 0 0 0 0.996078 0 0 0 0 0.215686 0 0 0 0.4 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_245_378"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_245_378" result="shape"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="shape" result="effect2_innerShadow_245_378"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="-4"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0 0.399038 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="effect2_innerShadow_245_378" result="effect3_innerShadow_245_378"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="-11"/>
                            <feGaussianBlur stdDeviation="4.95"/>
                            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0.0432692 0 0 0 0 0.0432692 0 0 0 0 0.0432692 0 0 0 0.6 0"/>
                            <feBlend mode="normal" in2="effect3_innerShadow_245_378" result="effect4_innerShadow_245_378"/>
                          </filter>
                          <linearGradient id="paint0_linear_245_378" x1="109" y1="74" x2="109" y2="144" gradientUnits="userSpaceOnUse">
                            <stop/>
                            <stop offset="1" stopColor="#666666"/>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* HCD Image in center - increased size */}
                    <div className="absolute z-20 flex items-center justify-center -mt-6">
                      <img 
                        src={HCD} 
                        alt="HCD"
                        className="w-16 h-16" 
                      />
                    </div>

                    {/* Icons around the circle - properly spaced and positioned */}
                    <div className="absolute left-[22%] top-16 inline-flex p-3 items-center gap-2 rounded-full bg-[#3A4747] z-20 drop-shadow-[0_0_20px_rgba(3,133,213,0.3)]">
                      <img src={bluetoothIcon} alt="Bluetooth" className="w-5 h-5"/>
                    </div>

                    <div className="absolute right-[22%] top-16 inline-flex p-3 items-center gap-2 rounded-full bg-[#3A2727] z-20 drop-shadow-[0_0_20px_rgba(217,6,6,0.2)]">
                      <img src={powerIcon} alt="Power" className="w-5 h-5"/>
                    </div>

                    <div className="absolute left-[22%] bottom-16 inline-flex p-3 items-center gap-2 rounded-full bg-[#47473B] z-20 drop-shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                      <img src={wifiIcon} alt="WiFi" className="w-5 h-5"/>
                    </div>

                    <div className="absolute right-[22%] bottom-16 inline-flex p-3 items-center gap-2 rounded-full bg-[#182518] z-20 drop-shadow-[0_0_20px_rgba(23,217,29,0.2)]">
                      <img src={batteryIcon} alt="Battery" className="w-5 h-5"/>
                    </div>
                  </div>

                  <div className="absolute left-5 bottom-16 text-white font-poppins text-lg font-bold leading-normal">
                    IoT Enabled
                  </div>
                  <div className="absolute left-5 bottom-6 text-white font-poppins text-sm font-normal leading-normal">
                    Pre-installed connectivity for battery analytics, start/stop, and more.
                  </div>
                </div>
              </div>

              {/* ========== ROW 3 ========== */}
              <div className="grid grid-cols-2 gap-8 w-full">
                
                {/* Column 1 - Double Battery */}
                <div className="h-80 rounded-2xl bg-[#191919] relative overflow-hidden">
                  {/* Dotted lines for tablet */}
                  <div className="absolute inset-0 opacity-20 overflow-hidden">
                    {/* Vertical dotted lines */}
                    <div className="absolute top-0 bottom-0 left-[21px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[51px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[81px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[111px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[141px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[171px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[201px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[231px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[261px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[291px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[321px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[351px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[381px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[411px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[441px] w-px border-l border-dashed border-[#474747]"></div>
                    <div className="absolute top-0 bottom-0 left-[471px] w-px border-l border-dashed border-[#474747]"></div>
                    {/* Horizontal dotted lines */}
                    <div className="absolute left-0 right-0 top-[31px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[61px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[91px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[121px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[151px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[181px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[211px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[241px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[271px] h-px border-t border-dashed border-[#474747]"></div>
                    <div className="absolute left-0 right-0 top-[301px] h-px border-t border-dashed border-[#474747]"></div>
                  </div>

                  {/* Black box container */}
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-56 h-40 rounded-2xl bg-[#101010] shadow-lg">
                    
                    {/* First battery */}
                    <div className="absolute top-[22%] left-16 transform -translate-x-1/2 w-10 h-1 bg-white"></div>
                    <div className="absolute top-12 left-16 transform -translate-x-1/2 w-12 h-20 rounded bg-[#182518]">
                      <div className="absolute top-2 left-1 right-1 bottom-2 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                          <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                        </svg>
                      </div>
                    </div>
                    
                    {/* Second battery */}
                    <div className="absolute top-[22%] left-[65%] transform -translate-x-1/2 w-10 h-1 bg-white"></div>
                    <div className="absolute top-12 left-[65%] transform -translate-x-1/2 w-12 h-20 rounded bg-[#182518]">
                      <div className="absolute top-2 left-1 right-1 bottom-2 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                          <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 bottom-16 text-white font-poppins text-lg font-bold leading-normal text-center w-64">
                    Double Battery Option
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 bottom-6 text-white font-poppins text-sm font-normal leading-normal text-center w-64">
                    Extend your range with 2 batteries in a secure lockable box.
                  </div>
                </div>

                {/* Column 2 - Government Certified */}
                <div className="h-80 rounded-2xl bg-white p-6 flex flex-col items-center justify-center text-center">
                  <div className="text-black text-2xl font-bold mb-4">
                    Government Certified
                  </div>
                  <div className="text-black font-inter text-base mb-6">
                    ICAT certified, fully compliant with regulations.
                  </div>
                  <img 
                    src={governmentCertImage} 
                    alt="Government Certified"
                    className="w-32 h-28 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================= */}
      {/* MOBILE VIEW (below 768px) */}
      {/* ============================================= */}
      <div className="block md:hidden w-full">
        {/* Full screen dark background */}
        <div className="w-screen min-h-screen bg-[#101010] flex justify-center py-8">
          <div className="w-full px-4">
            {/* Dark gray inner container with proper spacing */}
            <div className="flex flex-col gap-6 p-6 rounded-2xl bg-[#101010] w-full">
              
              {/* All features in single column */}
              
              {/* 200kg Capacity */}
              <div className="w-full h-64 rounded-2xl bg-[#E9FE37] relative overflow-hidden">
                <div className="absolute left-4 top-[13%] text-white text-4xl font-bold leading-none">
                  200kg
                </div>
                <div className="absolute left-4 bottom-[35%] text-black text-[20px] font-bold leading-normal">
                  200kg Weight Capacity
                </div>
                <div className="absolute left-4 bottom-[10%] text-black font-inter text-[20px] leading-normal">
                  Carry up to 200 kg with multiple cargo zones.
                </div>
                <div className="absolute right-0 -top-[4%]">
                  <img 
                    src={weight200} 
                    alt="Weight Capacity"
                    className="w-40 h-40 object-cover"
                  />
                </div>
              </div>

              {/* Durability */}
              <div className="w-full h-64 rounded-2xl bg-[#191919] relative overflow-hidden">
                {/* Image touching left side */}
                <div className="absolute left-0 top-0 h-full">
                  <img 
                    src={heavydutysteelbody} 
                    alt="Heavy Duty Steel Body"
                    className="object-cover aspect-3/2"
                  />
                </div>
                
                {/* Content area - starting from middle of image */}
                <div className="absolute left-1/2 top-0 right-0 bottom-0 pl-2">
                  {/* Strength Circle */}
                  <div className="absolute top-[22%] -left-[70%]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                      <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                    </svg>
                  </div>

                  {/* Strength Line */}
                  <div className="absolute top-[16%] -left-[66%]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="107" height="27" viewBox="0 0 107 27" fill="none">
                      <path d="M1 21.7059L64 25L106.5 1" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                    </svg>
                  </div>

                  {/* Strength Badge */}
                  <div className="absolute top-[12%] -left-[32%]">
                    <div className="inline-flex px-2 py-1 justify-center items-center gap-1 rounded-2xl border border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                      <span className="text-[#E9FE37] font-poppins text-xs font-normal">Strength</span>
                    </div>
                  </div>

                  {/* Durability Circle */}
                  <div className="absolute top-[46%] -left-[68%]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <circle cx="7.0001" cy="6.99961" r="5.4" stroke="#E9FE37" strokeWidth="2"/>
                      <circle cx="7.00029" cy="6.9998" r="3.2" fill="#E9FE37"/>
                    </svg>
                  </div>

                  {/* Durability Line */}
                  <div className="absolute top-[45%] -left-[65%]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="84" height="13" viewBox="0 0 86 16" fill="none">
                      <path d="M1 12.7059L47.7883 2L85 15" stroke="#E9FE37" strokeWidth="2" strokeDasharray="4 4"/>
                    </svg>
                  </div>

                  {/* Durability Badge */}
                  <div className="absolute top-[44%] -left-[40%]">
                    <div className="inline-flex px-2 py-1 justify-center items-center gap-1 rounded-2xl border border-[#E9FE37] bg-[#2C2F20] shadow-[0_0_20px_rgba(233,254,55,0.2)]">
                      <span className="text-[#E9FE37] font-poppins text-xs font-normal">Durability</span>
                    </div>
                  </div>
                </div>

                {/* Dotted lines */}
                <div className="absolute top-[60%] ml-60 flex flex-col gap-3">
                  <div className="w-screen border-b border-dashed border-[#353535]"></div>
                  <div className="w-full border-b border-dashed ml-[40px] border-[#353535]"></div>
                  <div className="w-full border-b border-dashed ml-[60px] border-[#353535]"></div>
                </div>

                <div className="absolute left-4 bottom-14 text-white font-inter text-base font-bold leading-normal">
                  Heavy-Duty Steel Body
                </div>
                <div className="absolute left-4 bottom-4 text-white font-inter text-sm font-normal leading-normal">
                  Reinforced for maximum durability and long-lasting use.
                </div>
              </div>

              {/* Minimal Plastic */}
              <div className="w-full h-64 rounded-2xl relative overflow-hidden">
                <img 
                  src={minimalPlasticImage} 
                  alt="Minimal Plastic Parts"
                  className="w-full h-full object-cover scale-125"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="absolute left-4 bottom-[30%] text-white text-base font-bold leading-normal z-10">
                  Minimal Plastic Parts
                </div>
                <div className="absolute left-4 bottom-[15%] text-white text-sm font-normal leading-normal z-10">
                  Built to reduce breakage and maintenance hassle
                </div>
              </div>

              {/* IoT Enabled */}
              <div className="w-full h-64 rounded-2xl bg-[#191919] relative overflow-hidden flex flex-col items-center">
                <div className="relative w-full h-40 flex items-center justify-center mt-8">
                  
                  {/* Outer circles */}
                  <div className="absolute flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none">
                      <circle opacity="0.4" cx="90" cy="90" r="89" stroke="#474747"/>
                    </svg>
                  </div>
                  
                  <div className="absolute flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150" fill="none">
                      <circle opacity="0.4" cx="75" cy="75" r="74" stroke="#474747"/>
                    </svg>
                  </div>
                  
                  <div className="absolute flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none">
                      <circle opacity="0.4" cx="60" cy="60" r="59" stroke="#474747"/>
                    </svg>
                  </div>
                  
                  <div className="absolute flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90" fill="none">
                      <circle opacity="0.4" cx="45" cy="45" r="44" stroke="#474747"/>
                    </svg>
                  </div>

                  {/* Main center circle with proper ellipse glow effect */}
                  <div className="absolute z-10 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[#101010] border border-gray-600 shadow-[0_0_60px_8px_rgba(233,255,55,0.3)]"></div>
                  </div>

                  {/* HCD Image in center */}
                  <div className="absolute z-20 flex items-center justify-center">
                    <img 
                      src={HCD} 
                      alt="HCD"
                      className="w-10 h-10"
                    />
                  </div>

                  {/* Icons around the circle - positioned properly inside container */}
                  <div className="absolute left-[30%] top-[4%] inline-flex p-2 items-center gap-2 rounded-full bg-[#3A4747] z-20 drop-shadow-[0_0_15px_rgba(3,133,213,0.2)]">
                    <img src={bluetoothIcon} alt="Bluetooth" className="w-4 h-4"/>
                  </div>

                  <div className="absolute right-[30%] top-[4%] inline-flex p-2 items-center gap-2 rounded-full bg-[#3A2727] z-20 drop-shadow-[0_0_15px_rgba(217,6,6,0.2)]">
                    <img src={powerIcon} alt="Power" className="w-4 h-4"/>
                  </div>

                  <div className="absolute left-[30%] bottom-[4%] inline-flex p-2 items-center gap-2 rounded-full bg-[#47473B]  drop-shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                    <img src={wifiIcon} alt="WiFi" className="w-4 h-4"/>
                  </div>

                  <div className="absolute right-[30%] bottom-[4%] inline-flex p-2 items-center gap-2 rounded-full bg-[#182518] z-20 drop-shadow-[0_0_15px_rgba(23,217,29,0.2)]">
                    <img src={batteryIcon} alt="Battery" className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute left-4 bottom-[25%] text-white font-poppins text-base font-bold leading-normal">
                  IoT Enabled
                </div>
                <div className="absolute left-4 bottom-6 text-white font-poppins text-sm font-normal leading-normal">
                  Pre-installed connectivity for battery analytics.
                </div>
              </div>

              {/* Double Battery */}
              <div className="w-full h-64 rounded-2xl bg-[#191919] relative overflow-hidden">
                {/* Simplified dotted lines for mobile */}
                <div className="absolute inset-0 opacity-20 overflow-hidden">
                  {/* Horizontal dotted lines */}
                  <div className="absolute top-0 bottom-0 left-[21px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[51px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[81px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[111px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[141px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[171px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[201px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[231px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[261px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[291px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[321px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[351px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[381px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[411px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[441px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[471px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[501px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[531px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[561px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[591px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[621px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[651px] w-px border-l border-dashed border-[#474747]"></div>
                  <div className="absolute top-0 bottom-0 left-[681px] w-px border-l border-dashed border-[#474747]"></div>

                  {/* Vertical dotted lines */}
                  <div className="absolute left-0 right-0 top-[31px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[61px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[91px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[121px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[151px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[181px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[211px] h-px border-t border-dashed border-[#474747]"></div>
                  <div className="absolute left-0 right-0 top-[241px] h-px border-t border-dashed border-[#474747]"></div>
                </div>

                {/* Black box container */}
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-48 h-32 rounded-xl bg-[#101010] shadow-lg">
                  
                  {/* First battery */}
                  <div className="absolute top-4 left-[35%] transform -translate-x-1/2 w-8 h-1 bg-white"></div>
                  <div className="absolute top-8 left-[35%] transform -translate-x-1/2 w-10 h-16 rounded bg-[#182518]">
                    <div className="absolute top-1 left-2 right-1 bottom-1 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                        <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Second battery */}
                  <div className="absolute top-4 left-[65%] transform -translate-x-1/2 w-8 h-1 bg-white"></div>
                  <div className="absolute top-8 left-[65%] transform -translate-x-1/2 w-10 h-16 rounded bg-[#182518]">
                    <div className="absolute top-1 left-1 right-1 bottom-1 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 35 35" fill="none" className="drop-shadow-[0_0_6px_#17D91D]">
                        <path fillRule="evenodd" clipRule="evenodd" d="M24.7919 2.91675L22.2518 13.1251H29.5435L11.7013 32.0834L15.6927 16.0417H9.85938L13.1251 2.91675H24.7919Z" fill="#17D91D"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 bottom-12 text-white font-poppins text-base font-bold leading-normal text-center w-48">
                  Double Battery Option
                </div>
                <div className="absolute left-[45%] transform -translate-x-1/2 bottom-6 text-white font-poppins text-sm font-normal leading-normal text-center w-48 whitespace-nowrap">
                  Extend your range with 2 batteries.
                </div>
              </div>

              {/* Government Certified */}
              <div className="w-full h-64 rounded-2xl bg-white p-6 flex flex-col items-center justify-center text-center">
                <div className="text-black text-xl font-bold mb-4">
                  Government Certified
                </div>
                <div className="text-black font-inter text-base mb-6">
                  ICAT certified, fully compliant with regulations.
                </div>
                <img 
                  src={governmentCertImage} 
                  alt="Government Certified"
                  className="w-28 h-24 object-cover"
                />
              </div>
            </div>
          </div>
        </div> 
      </div>
    </div>
  );
};

export default FeaturesGrid;
