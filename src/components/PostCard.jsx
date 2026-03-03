import React from "react";
import bucketService from "../appwrite_backend/bucket";
// import {} from "../appwrite_backend/database";
import { Link } from "react-router-dom";
import {useSelector,useDispatch} from 'react-redux'
import parse from 'html-react-parser'

const PostCard = ({ post }) => {
  // const userData = useSelector((state)=>state.auth.userData);
  console.log("postCard mein post aayi hai :: post::", post);
  
  return (
    <>
      <Link
        to={`/post/${post.$id}`}
        className="flex flex-col gap-1 bg-fuchsia-900 min-h-40 p-3 border-y-2 border-red-500"
      >
        <div className=" author-details w-full justify-between bg-red-400 flex gap-2 text-sm font-light text-gray-600 text-center ">
          <div className="flex gap-2 text-center justify-center items-center ">
            <div className="h-5 w-5">
            <img
              src="../../public/author-sign-svgrepo-com.svg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-base font-medium">{post.author}</p>
          </div>
          {post.status == "private" && (
              <p className="w-6 h-fit rounded-full bg-red-500 text-white items-center">
                P
              </p>
            )}

        </div>
        <div className="flex justify-between w-full">
          <div
            className="blog-content w-[70%] py-2 px-2  my-0.5 flex flex-col gap-2
           bg-amber-900"
          >
            <div className="text-pretty">
              <h2 className="text-2xl font-bold">
                {post.title}
              </h2>
              <h3 className="text-pretty text-gray-400 ">
                {parse(post.content.substring(0, 100))}...
              </h3>
            </div>
            {/* <div className="max-h-[50%] bg-blue-400 flex gap-2 justify-around mt-2  items-center text-center text-sm">
              <div className="flex gap-2 text-sm font-normal text-gray-600 items-center text-center">
                <div className="h-6 w-6">
                  <img
                    src="../../public/calender-svgrepo-com.svg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p>7 Feb</p>
              </div>
              <div className="flex gap-2 text-sm font-normal text-gray-600 items-center text-center">
                <div className="h-6 w-6">
                  <img
                    src="../../public/like-heart-svgrepo-com.svg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p>7 Feb</p>
              </div>
              <div className="flex gap-2 text-sm font-normal text-gray-600 items-center text-center">
                <div className="h-6 w-6">
                  <img
                    src="../../public/save-svgrepo-com (1).svg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p>7 Feb</p>
              </div>
            </div> */}

            {/* <p className="flex"><img src="../../public/icons8-create-48.png" alt=""className="w-full h-full object-cover" /> 7 feb</p> */}
            {/* <p><img src="../../public/icons8-update-24.png" alt="" className="w-full h-full object-cover"  />update</p> */}
            {/* <p><img src="../../public/icons8-like-50 (1).png" alt="" className="w-full h-full object-cover"  />like</p>
              <p><img src="../../public/" alt="" /></p> */}
            {/* */}
            
          </div>
          <div className="blogImage w-[20%] bg-blue-200 aspect-square rounded-md">
            <img
              src={`${bucketService.showImage(post.blogImage)}`}
              alt={`Blog Image`}
              className="object-cover object-center w-full h-full rounded-md"
            />
          </div>
        </div>
      </Link>
    </>
  );
};

export default PostCard;
