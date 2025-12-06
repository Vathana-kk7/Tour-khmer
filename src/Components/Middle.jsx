  import React, { useEffect } from "react";
  import AOS from "aos";
  import "aos/dist/aos.css";
  import { benefits } from "./KhmerTour";
  import { BsCalendar2Date } from "react-icons/bs";
  import { FaMapLocationDot, FaStar } from "react-icons/fa6";
  import { middle } from "./Khmermiddle";
import { FaTelegramPlane } from "react-icons/fa";
  function Middle() {
    // Initialize AOS for animations
    useEffect(()=>{
      AOS.init({
        duration:1100,
        once:false,
        mirror:true,
      })
    },[]);
    const places = [
      { src: "/Natural-Parks-Kampot.jpg", province: "ខេត្ត​ កំពត" },
      { src: "/Angkor.jpg", province: "ខេត្ត​ សៀមរាប" },
      { src: "/Breseyhanu.jpg", province: "ខេត្ត​ កោះកុង" },
    ];

    return (
      <div className="bg-gray-50">
        {/* Popular Places */}
        <div className="mt-10 py-7 px-4 rounded-xl relative">
          <div data-aos="fade-up">
            <h3 className="font-moul text-xl mb-2 md:px-20 md:text-2xl lg:ml-[90px] lg:w-[1000px]">
              កន្លែងទេសចរណ៏ <span className="text-green-400">ពេញនិយម</span>
            </h3>
            <h5 className="font-battambong text-lg font-normal leading-relaxed text-gray-700 mb-2 md:px-20 lg:ml-[90px] lg:w-[1000px]">
              កម្ពុជា ជាប្រទេសមួយដែលសម្បូរទៅដោយកន្លែង 
              ទេសចរណ៍ដ៏អស្ចារ្យដែលធ្វើឲ្យអ្នកទេសចរពីគ្រប់ទិសទី 
              ចង់មកទស្សនា។ ប៉ុន្តែប្រសិនបើអ្នកមានពេលវេលាមាន 
              កម្រិតហើយចង់ទៅទស្សនាកន្លែងល្អបំផុតនៅកម្ពុជាខ្ញុំសូម 
              ណែនាំកន្លែងទាំងនេះ៖
            </h5>
          </div>

          {/* Horizontal scroll for places */}
          <div className="relative overflow-x-auto flex gap-9 right-2 scroll-smooth rounded-xl p-5 md:px-20 lg:w-full">
            <div className="flex gap-7 mb-2 md:justify-center lg:w-full" data-aos="fade-up" data-aos-anchor-placement="top-center">
              {places.map((plac, i) => (
                <div key={i} className="w-[340px] md:w-[340px] md:h-[400px] lg:h-[480px] lg:w-[400px] flex-shrink-0 relative overflow-hidden rounded-lg">
                  <h2 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center z-20 font-moul text-xl">
                    <span className="font-battambong text-xl">ដំណើរកម្សាន្ត</span><br />
                    {plac.province}
                  </h2>
                  <div className="w-full h-full">
                    <img 
                      src={plac.src} 
                      alt={plac.province} 
                      className="w-full h-full object-cover duration-500 ease-in-out hover:scale-[1.4] hover:brightness-110 cursor-pointer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Khmer Tour Benefits */}
        <div className="my-1 p-4">
          <div className="text-center text-4xl">
            <a href="#">
              ខ្មែរ- <span className="font-Eng">Tour</span>
            </a>
          </div>
          <div className="grid grid-cols-1 justify-center md:grid-cols-2 md:w-[800px] lg:grid-cols-3 md:gap-5 mt-10 mx-auto lg:w-[1300px] px-4">
            {benefits.map((value, index) => (
              <div 
                key={index} 
                className="flex bg-white shadow-lg p-4 border border-gray-300 rounded-lg mt-7 lg:w-[400px] lg:p-10"
                data-aos="zoom-in" 
                data-aos-delay={index * 1780}      
                data-aos-duration="500"
              >
                <div className={`${value.bgColor} rounded-4xl w-[100px] h-[100px] flex justify-center items-center`}>
                  {value.icon}
                </div>
                <div className="ms-5 w-[170px]">
                  <h1 className="font-battambong text-2xl">{value.title}</h1>
                  <span className="text-gray-700">{value.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Section with Background */}
        <div
          className="relative bg-fixed bg-center bg-cover h-[3080px] md:h-[2000px] lg:h-[1160px]"
          style={{ backgroundImage: "url('/BG-Angkor.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/40 z-10"></div>

          <div className="absolute z-20 text-white ms-7 mt-20 text-center py-4 pr-5 lg:ms-0 lg:w-full">
            
              <div className="flex items-center justify-center">
              <img src="/Flage.jpg" className="w-[50px] h-[50px] = " alt="Flag" />
              <h1 className="font-moul text-2xl mt-3 ms-2 mb-5">
                <span className="text-yellow-300">កន្លែងដើរលេង</span> ក្នុងស្រុក
              </h1>
            </div>

              <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 lg:max-w-[1300px] lg:mx-auto ">
                    {middle.map((value,index)=>(
                  <div key={index} className="bg-white shadow-lg w-full h-[420px] rounded-lg p-4 mb-10  " data-aos="zoom-in-up" >
                  <div className="h-[210px] rounded-lg relative">
                    <div className="absolute">
                      <h1 className="bg-green-400 p-1 rounded-tl-lg px-4">ល្បីល្បាញ</h1>
                    </div>
                    <img src={`${value.img}`} className="object-cover rounded-lg w-full h-full" alt="Natural" />
                  </div>
                  <div className="text-black flex justify-between mt-3 mb-2">
                    <div className="flex font-battambong text-xl items-center">
                      <FaMapLocationDot className="mt-1 text-green-400"/>
                      <h1 className="ms-2 text-green-400">{value.pro}</h1>
                    </div>
                    <div className="flex text-xl items-center">
                      <BsCalendar2Date className="mt-1 text-green-400 ms-5"/>
                      <h1 className="me-10 ms-1 font-battambong text-green-400">1 ម៉ោង</h1>
                    </div>
                  </div>
                  <div className="h-[60px]">
                    <p className="flex flex-wrap text-xl font-battambong text-black mb-2">
                      Lorem, ipsum dolor sit amet<br />consectetur adipisicing elit.
                    </p>
                    <div className="border-b bg-gray-800"></div>
                  </div>
                  <div className="flex flex-wrap justify-between mt-5">
                    <div className="text-black">
                      <h1 className="font-battambong">
                        តម្លៃធ្វើដំណើរ៖ <br />
                        <span className="text-green-400">{value.cost}</span>
                      </h1>
                    </div>
                    <div className="text-black">
                      <h1>Rating:<br />
                        <div className="flex">
                          <FaStar className="text-yellow-400"/>
                          <FaStar className="text-yellow-400"/>
                          <FaStar className="text-yellow-400"/>
                          <FaStar/>
                          <FaStar/>
                        </div>
                      </h1>
                    </div>
                  </div>
                </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white w-full  shadow-lg h-[130px] m-auto">
              <div className=" flex  items-center flex-col mt-5">
                  <h1 className="text-2xl font-battambong p-4 flex mt-5 items-center text-4xl">Disign by Tola</h1>
                <div className="flex">
                  <div><input type="text" className="ms-4  border-1 p-1 px-10 relative md:px-20 md:left-[-80px]"   placeholder="Email address..."/></div>
                  <div className="absolute ms-61  bg-green-400 w-[42px]  p-2  flex justify-center items-center"><FaTelegramPlane/></div>
                </div>
              </div>
          </div> 

          <div className="bg-gray-600 w-full h-[610px] p-5">
                <div className="flex">
                  <div className=" w-full h-[250px] p-5">
                    <h1 className="text-3xl text-white">
                      ខ្មែរ-<span className="font-battambong text-white">Tour <br /> <span className="text-2xl ">ចង់ដើរលេង...</span> </span>
                      <button className="bg-green-400 rounded-4xl text-lg p-2 px-5 font-battambong text-white">កក់សំបុត្រ</button>
                    </h1>
                  </div>
                  <div className=" w-full h-[250px] p-5">
                    <h1 className="text-2xl text-white">Quick Link
                        <span className="text-lg font-battambong text-white"><br />
                          ទំព័រដើម 
                          អំពីយើង 
                          ទេសចរណ៍ 
                          ទំនាក់ទំនង 
                          ជំនួយការ
                        </span>              
                    </h1>
                  </div>
                </div>
                <div className="flex">
                    <div className=" w-full h-[250px] p-5">
                    <h1 className="text-3xl text-white">
                      ខ្មែរ-<span className="font-battambong text-white">Tour <br /> <span className="text-2xl ">ចង់ដើរលេង...</span> </span>
                      <button className=" rounded-4xl text-lg p-2 px-5 font-battambong text-white">កក់សំបុត្រ</button>
                    </h1>
                  </div>
                  <div className="  w-full h-[250px] p-5">
                    <h1 className="text-2xl text-white">Quick Link
                        <span className="text-lg font-battambong text-white"><br />
                          ទំព័រដើម 
                          អំពីយើង 
                          ទេសចរណ៍ 
                          ទំនាក់ទំនង 
                          ជំនួយការ
                        </span>              
                    </h1>
                  </div>
                  <div className="border-b bg-red-800"></div>
                </div>
          </div> 
        </div>
    );
  }

  export default Middle;
