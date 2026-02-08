import React from "react";
import Image from "next/image";
import { LuMessageCircle } from "react-icons/lu";
import { FaHeart, FaRetweet, FaShare } from "react-icons/fa";

const FeedCard: React.FC = () => {
    return (
        <div className="border border-l-0 border-r-0 border-b-0 border-gray-700 p-2 hover:bg-slate-900 transition-all duration-200 cursor-pointer">
            <div className="grid grid-cols-12 gap-3">
                {/* Left Column */}
                <div className="col-span-1">
                    <Image src="https://lh3.googleusercontent.com/ogw/AF2bZyiv8eIaaHg67nwa4kItMsLL4hETsS6GQTZFWHoUMprNIAQ=s64-c-mo" alt="user-image" width={50} height={50} />
                </div>
                {/* Right Column */}
                <div className="col-span-11">
                    <h6 className="text-xs font-semibold">Shivam Gupta</h6>
                    <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <div className="flex justify-between mt-6 text-xl items-center p-2 w-[80%]">
                        <div>
                            <LuMessageCircle />
                        </div>
                        <div>
                            <FaRetweet />
                        </div>
                        <div>
                            <FaHeart />
                        </div>
                        <div>
                            <FaShare />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeedCard;