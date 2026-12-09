import { FaTelegramPlane } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoLogoReddit } from 'react-icons/io'

export const Footer = () => {
  return (
    <footer className="flex items-center justify-between py-10 bg-black">
      <div className=""></div>
      <div className="">
        <ul className="flex flex-col items-center justify-center gap-0.5">
          <li>
            <h1 className="font-serif text-[#F8FAFC] text-[32px] font-medium uppercase">
              onlyFlix
            </h1>
          </li>
          <li>
            <span className='text-sm text-white hover:text-blue-700 cursor-pointer'>info@onlyflix.to</span>
          </li>
          <li>
            <span className='text-sm text-white hover:text-blue-700 cursor-pointer'>Privacy Policy</span>
          </li>
          <li className="flex items-center gap-4 text-blue-700">
            <FaXTwitter />
            <IoLogoReddit />
            <FaTelegramPlane />
          </li>
        </ul>
      </div>
      <div className=""></div>
    </footer>
  )
}
