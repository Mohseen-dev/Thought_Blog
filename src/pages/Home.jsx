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
    <Container>
    <div className="post-Container w-[80%] mx-auto py-8 bg-green-300">
      <div className="flex flex-col flex-wrap gap-2">
        {posts && posts.map((UserPost)=>(
          <div key={UserPost.$id} className="bg-amber-300 w-[70%] mx-auto">
            <PostCard post={UserPost}/>
          </div>
        ))}
      </div>

    </div>
    </Container>
  ):(<div>No Posts</div>)
};

export default Home;
