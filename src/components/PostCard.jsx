import React from "react";
import bucketService from "../appwrite_backend/bucket";
// import {} from "../appwrite_backend/database";
import { Link } from "react-router-dom";

const PostCard = ({post}) => {
  // console.log("postCard mein post aayi hai :: post::",post)
  return (
    <>
      <Link to={`/post/${post.$id}`}>
        <div className="w-40 h-fit p-3 flex flex-col justify-center text-center ">
          <div className="w-full">
            <img
              src={`${bucketService.showImage(post.blogImage)}`}
              alt={`Blog Image`}
              className="object-cover w-full"
            />
          </div>
          <div className=" flex justify-between items-center my-0.5">
            <h3 className="">{post.title}</h3>
            {post.status=="private"&&(<p className="w-6 h-fit rounded-full bg-red-500 text-white items-center">P</p>)}
          </div>
        </div>
      </Link>
    </>
  );
};

export default PostCard;
