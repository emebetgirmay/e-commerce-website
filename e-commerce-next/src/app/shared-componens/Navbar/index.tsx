
import Link from 'next/link';
import { FaSearch } from 'react-icons/fa';


const Navbar = ()=>{
  
     return(
        <nav className='flex justify-around  py-7 text-black shadow-md'>
            <div className='text-2xl font-bold md:px-0'>
                Exclusive
            </div>
            <div className='flex gap-10'>
                <Link href="/" className='hover:underline'>Home</Link>
                 <Link href="/contact" className='hover:underline'>Contact</Link>
                  <Link href="/about" className='hover:underline'>About</Link>
                   <Link href="/signup" className='hover:underline'>Sign Up</Link>
            </div>
           <div className='flex items-center bg-white rounded-full px-3 py-1 text-gray-800'>
                <input
                type='text'
                placeholder='what are you looking for?'
                className='outline-none bg-transparent px-2 w-62 md:w-50' />
                <button className='ml-2 text-black-500'>
                    <FaSearch size={18}/>
                </button>
                
            </div>
        </nav>
     )

}

export default Navbar;
     