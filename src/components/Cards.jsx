import React from "react";
import Single from "../assets/single.png"
import Double from "../assets/double.jpeg"
import Tripple from "../assets/tripple.png"

const Cards = () => {
    return (
        <div className="w-full py-40 px-4 bg-white ">
            <div className="mx-w-[1240px] mx-auto grid md:grid-cols-3 gap-8">
                <div className="w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
                    <img className="w-20 mx-auto -mt-12 bg-white" src={Single} alt="" />
                    <h2 className="text-2xl font-bold text-center
                     py-8">Single User</h2>
                    <p className="text-center font-bold text-4xl">$149</p>
                    <div className="text-center font-medium">
                        <p className="py-2 border-b mx-8 mt-8 ">500 GB Storage</p>
                        <p className="py-2 border-b mx-8 ">1 Granted User</p>
                        <p className="py-2 border-b mx-8 ">Send up to 2 GB</p>
                    </div>
                    <button className='rounded-md font-medium bg-[#00df9a] my-6 mx-auto py-3 w-[200px] text-black'>Start Trial</button>
                </div>
                <div className="w-full shadow-xl flex flex-col p-4 my-8 md:my-0 rounded-lg hover:scale-105 duration-300">
                    <img className="w-20 mx-auto -mt-12 bg-transparent" src={Double} alt="" />
                    <h2 className="text-2xl font-bold text-center
                     py-8">Single User</h2>
                    <p className="text-center font-bold text-4xl">$149</p>
                    <div className="text-center font-medium">
                        <p className="py-2 border-b mx-8 mt-8 ">500 GB Storage</p>
                        <p className="py-2 border-b mx-8 ">1 Granted User</p>
                        <p className="py-2 border-b mx-8 ">Send up to 2 GB</p>
                    </div>
                    <button className='rounded-md font-medium text-[#00df9a] my-6 mx-auto py-3 w-[200px] bg-black'>Start Trial</button>
                </div>
                <div className="w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
                    <img className="w-20 mx-auto -mt-12 bg-white" src={Tripple} alt="" />
                    <h2 className="text-2xl font-bold text-center
                     py-8">Single User</h2>
                    <p className="text-center font-bold text-4xl">$149</p>
                    <div className="text-center font-medium">
                        <p className="py-2 border-b mx-8 mt-8 ">500 GB Storage</p>
                        <p className="py-2 border-b mx-8 ">1 Granted User</p>
                        <p className="py-2 border-b mx-8 ">Send up to 2 GB</p>
                    </div>
                    <button className='rounded-md font-medium bg-[#00df9a] my-6 mx-auto py-3 w-[200px] text-black'>Start Trial</button>
                </div>
            </div>
        </div>
    )
}

export default Cards