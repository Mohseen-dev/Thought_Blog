import React, {useEffect, useState } from "react";
import { PostCard,Container } from "../components/indexComponents";
import dbService from "../appwrite_backend/database.js";

const Home = () => {
  const [posts, setPosts] = useState();

  useEffect(() => {
    dbService.getAllPosts().then((posts)=>{
      if(posts){
        setPosts(posts.documents)
      }
    }).catch((err)=>{
      console.log("HomePage :: useEffect :: error :",err)
    })

  }, []);
  
  return posts?(
    <div className="w-full">
      <div className="flex flex-wrap">
        {posts && posts.map((UserPost)=>(
          <div key={UserPost.$id}>
            <PostCard post={UserPost}/>
          </div>
        ))}
      </div>

    </div>
  ):(<div>No Posts</div>)
};

export default Home;
