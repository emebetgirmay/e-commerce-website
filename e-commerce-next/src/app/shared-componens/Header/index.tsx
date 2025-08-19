
import {FaChevronDown} from 'react-icons/fa';
const Header =() =>{
    return(
        <header className='bg-black text-white text-align-center  justify-center py-5 text-sm'>
       <div className="flex justify-center items-center gap-3 text-s">
        <div className='pl-130 flex justify-center items-center gap-3 text-s '>
         <p className='text-s  '>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
         <button className='text-white font-bold underline'> Shopnow </button>
         </div>
         <div className='flex justify-end items-center   gap-2 '>
        <span className='ml-90'>English </span>
        <FaChevronDown size={12}/>
        </div>
            </div>

        </header> 
           
                
            
        
    )
}
export default Header;