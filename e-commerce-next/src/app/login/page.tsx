'use client'
import Image from "next/image";
import Button from "../shared-componens/Button";
import Footer from "../shared-componens/Footer";
import Header from "../shared-componens/Header";
import Navbar from "../shared-componens/Navbar";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <div className="flex overflow-y-scroll scrollbar-hide ">

        <Image
          src={'/login image.webp'}
          alt="Login image"
          width={0}
          height={0}
          sizes="100vw"
          className="w-[50%] h-250 py-20" />
        <div className="pl-50 py-70 w-[35%]">
          <p className="text-[45px]">Log in to Exclusive</p>
          <p className="text-[20px] mb-5">Enter your details below</p>
          <form>

            <input
              type="email"
              placeholder="Email Or Phone Number"
              className=" w-full py-5 bg-transparent border-b border-gray-400 focus:outline-none  placeholder-gray-500" />
            <input
              type="text"
              placeholder="Password"
              className="w-full py-5 bg-transparent border-b border-gray-400 focus:outline-none  placeholder-gray-500" />
            <div className="flex py-6 justify-between">
              <div className="bg-pink-700 w-30">
               <Link href='/home' ><Button
                  buttonText="Log in"
                  variant=""
                  onclickHandler={() => alert('You have successfully logged in')}
                />
                </Link>
              </div>
              <button className="text-pink-500   ">
                Forget Password?

              </button>
            </div>




          </form>
        </div>

      </div>
      <Footer />
    </div>
  )
}

export default LoginPage;