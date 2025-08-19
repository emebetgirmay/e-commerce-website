'use client;'
import Sales from "./components/Sales";
import Link from "next/link";
import Header from "../shared-componens/Header"
import Navbar from "../shared-componens/Navbar"
import Image from 'next/image';
import { FaChevronDown } from 'react-icons/fa';
import { FaArrowRight } from "react-icons/fa";
import Catagory from "./components/Category";
import BestProducts from "./components/Best-Products";
import ExpoloreProducts from "./components/Explore-Products";
import NewArrival from "./components/New Arrival";
import Footer from "../shared-componens/Footer";
const HomePage = () => {
    return (
        <div className="">
            <Header />
            <Navbar/>
       
            <div className="pl-6">
                <div className="flex w-[100%] ">
                    <div className=" text-[20px] py-10 text-lg leading-[40px] px-30">
                        <ul>
                            <li><Link className="gap-4 flex" href="/"> Woman&apos;s Fashion <FaChevronDown className="my-3" /> </Link></li>
                            <li><Link className="gap-10 flex" href="/"> Men&apos;s Fashion <FaChevronDown className="my-3" /></Link></li>
                            <li><Link href="/">Electronics</Link></li>
                            <li><Link href="/">Home & Lifestyle</Link></li>
                            <li><Link href="/"> Medicine</Link></li>
                            <li><Link href="/"> Sports & Outdoor</Link></li>
                            <li><Link href='/'>Baby&apos;s & Toys</Link></li>
                            <li><Link href='/'>Groceries & Pets</Link></li>
                            <li><Link href="/"> Health & Beauty</Link></li>
                        </ul>
                    </div>
                    <div className="w-px bg-gray-300 h-90 mr-15"></div>
                    <div className="flex my-10 w-[65%] p-10 bg-black mr-20 text-white">
                        <div>
                            <div className="flex ">
                                <Image
                                    src={'/pple.png'}
                                    alt="Apple Logo"
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    className="w-10 m-5"
                                />
                                <p className="pt-6 text-white text-xl ">iphone 14 Series</p>
                            </div>
                            <h1 className="pt-6 pl-6 text-[50px] w-90 font-bold"> Up to 10% off Voucher</h1>
                            <p className="underline pl-6 flex gap-3">shop Now <FaArrowRight className="my-1" /></p>

                        </div>
                        <div>
                            <Image
                                src={'/hero_endframe__cvklg0xk3w6e_large 2.png'}
                                alt=""
                                width={0}
                                height={0}
                                sizes="100vw"
                                className="w-100" />
                        </div>

                    </div>
                </div>
                <Sales />
                <Catagory />
                <BestProducts />
                <ExpoloreProducts />
                <NewArrival />
                <Footer/>
            </div>
        </div>

    )
}

export default HomePage;