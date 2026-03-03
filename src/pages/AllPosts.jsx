import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import dbService from "../appwrite_backend/database";
import {PostCard,Container} from '../components/indexComponents'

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

export default AllPosts;
