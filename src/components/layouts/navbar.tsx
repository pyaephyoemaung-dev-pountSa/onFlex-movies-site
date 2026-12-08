import { Menu, Moon, Search, Sun, User } from 'lucide-react'
import { IoLogoReddit } from 'react-icons/io'
import { FaXTwitter } from 'react-icons/fa6'
import { FaTelegramPlane } from 'react-icons/fa'
import { useTheme } from './theme-provider'
import { Button } from '../ui/button'

export const Navbar = () => {
  const { toggleTheme } = useTheme()
  return (
    <nav className="flex items-center justify-between px-20 h-20 sticky top-0 z-50 text-white ">
      <div className="">
        <ul className="flex items-center gap-10">
          <li>
            <Menu />
          </li>
          <li>
            <FaXTwitter />
          </li>
          <li>
            <IoLogoReddit />
          </li>
          <li>
            <FaTelegramPlane />
          </li>
        </ul>
      </div>
      <div className="">
        <h1 className="font-serif text-[#F8FAFC] text-[32px] font-medium uppercase">
          onlyFlix
        </h1>
      </div>
      <div className="">
        <ul className="flex items-center gap-10">
          <li>
            <User />
          </li>
          <li>
            <Search />
          </li>
          <li>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
