import React from 'react'
import { FaDove, FaPeopleRoof } from 'react-icons/fa6';
import { GiCrossedAirFlows } from "react-icons/gi";
import { MdOutlineConnectWithoutContact } from 'react-icons/md';
import { TbBrandBooking, TbPhoneRinging } from 'react-icons/tb';
   export const benefits = [
  {
    title: "សុវត្ថិភាព",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <GiCrossedAirFlows className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-blue-200",
  },
  {
    title: "សេវាកម្មល្អ",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <TbBrandBooking className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-green-200",
  },
  {
    title: "មានភាពងាយស្រួល",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <TbPhoneRinging className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-pink-200",
  },
  {
    title: "តម្លៃសមរម្យ",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <FaPeopleRoof className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-yellow-200",
  },
  {
    title: "ជឿទុកចិត្តបាន",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <MdOutlineConnectWithoutContact className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-gray-200",
  },
  {
    title: "ទាន់សម័យ",
    desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore...",
    icon: <FaDove className="object-cover h-[50px] w-[50px]" />,
    bgColor:"bg-sky-200",
    
  },
];
 function KhmerTour() {
  return (
    <div></div>
  )
}

export default KhmerTour
