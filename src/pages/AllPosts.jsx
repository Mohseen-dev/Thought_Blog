import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import dbService from "../appwrite_backend/database";
import {PostCard} from '../components/indexComponents'

const AllPosts = () => {
  const [posts, setPosts] = useState();
  const userData = useSelector((state) => state.auth.userData);
  const userId = userData.$id;
//   console.log("userData from state in AllPosts page", userId);
//   console.log("post of userId :: posts ::", posts);

  useEffect(() => {
    if (!userId) return;

    dbService
      .getActualAllPosts()
      .then((userPosts) => {
        const filterPosts = userPosts.documents.filter(
          (post) => post.userId === userId,
        );
        setPosts(filterPosts);
      })
      .catch(console.log);
  }, [userId]);

  return posts && posts.length >0 ?(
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

export default AllPosts;
