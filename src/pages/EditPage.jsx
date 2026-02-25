import React, { useEffect, useState } from "react";
import { Container, PostForm } from "../components/indexComponents";
import { useParams } from "react-router-dom";
import dbService from "../appwrite_backend/database";

const EditPage = () => {
    const {slug} = useParams();
//   const { slug } = useParams();

//   console.log("edit page slug ",slug)
  const [post, setPost] = useState({});
//   console.log("post in edit page ",post)

  useEffect(() => {
    dbService
      .getPost(slug)
      .then((post) => post && setPost(post))
      .catch((e) => console.log("EditPage :: useEffect :: error ::", e));
  }, [slug]);
  return (
    <div>
      <Container>
        <PostForm post={post} />
      </Container>
    </div>
  );
};

export default EditPage;
