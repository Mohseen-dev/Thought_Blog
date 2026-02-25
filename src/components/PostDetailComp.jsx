import React, { useState, useEffect } from "react";
import bucketService from "../appwrite_backend/bucket";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import dbService from "../appwrite_backend/database";
import Button from "./Button";
import parse from "html-react-parser";

const PostDetailComp = () => {
  const [post, setPost] = useState();
  const { slug } = useParams();
  // console.log("slug from postdetail ::",slug)
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const isAuther = post && userData ? post.userId === userData.$id : false;

  const deletePost = () => {
    console.log("delete button is clicking ")
    dbService
      .deletePost(post.$id)
      .then(() => {
        bucketService.deleteImage(post.blogImage)
        navigate("/")
        // if (status) {
        //   bucketService.deleteImage(post.blogImage);
        //   navigate("/");
        // }
      })
      .catch((e) => console.log("PostDetail :: deletePost :: error :", e));
  };

  useEffect(() => {
    dbService
      .getPost(slug)
      .then((post) => post && setPost(post))
      .catch((e) => console.log("PostDetails :: useEffect :: error", e));
  }, [slug, navigate]);

return post ? (
  <div>
    {isAuther && (
      <div>
        <Link to={`/edit-post/${post.$id}`}>
          <Button bgColor="bg-greeen-500">Edit</Button>
        </Link>
        <Button bgColor="bg-red-500" onClick={deletePost}>
          Delete
        </Button>
      </div>
    )}
    <div className="w-40">
      <img
        src={`${bucketService.showImage(post.blogImage)}`}
        alt={post.title}
        className="object-cover rounded-lg"
      />
    </div>

      <div className="w-40">{parse(post.content)}</div>
    </div>
  ) : (
    <div>Loading...</div>
  );
};

export default PostDetailComp;
