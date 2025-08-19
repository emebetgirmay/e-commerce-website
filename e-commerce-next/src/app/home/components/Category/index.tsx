
import { FaMobileAlt, FaDesktop, FaCamera, FaGamepad, FaHeadphones, FaStopwatch } from "react-icons/fa";



const Catagory = () => {
    return (
        <div>
            <div className="flex pt-10">
                <div className="w-5  bg-pink-700 rounded h-10 my-10 ml-30"></div>
                <div className="pt-12 pl-2 text-pink-700 font-bold">
                    Categories
                </div>
            </div>
            <p className="font-bold text-[40px] ml-30">Browse By Category</p>
            <div className=" flex  justify-evenly py-15 mx-20">
                <div className="outline hover:bg-pink-700 hover:text-white p-5 px-15 ">
                    <FaMobileAlt size={130} />
                    <p className="px-3 pt-5">Phones</p>
                </div>
                <div className="outline hover:bg-pink-700 hover:text-white p-5 px-15">
                    <FaDesktop size={100} />
                    <p className="px-3 pt-5">Computers</p>
                </div>
                <div className="outline hover:bg-pink-700 hover:text-white p-5 px-15">
                    <FaStopwatch size={100} />
                    <p className="px-3 pt-5">Smartwatch</p>
                </div>
                <div className="outline hover:bg-pink-700 hover:text-white p-5 px-15">
                    <FaCamera size={100} />
                    <p className="px-3 pt-5">Camera</p>
                </div>
                <div className="outline hover:bg-pink-700 hover:text-white p-5 px-15">
                    <FaHeadphones size={100} />
                    <p className="px-3 pt-5">HeadPhones</p>
                </div>


            </div>
            <hr className="w-6 mx-40 text-gray-300 px-185 py-2 "></hr>
        </div>

    )
};
export default Catagory;