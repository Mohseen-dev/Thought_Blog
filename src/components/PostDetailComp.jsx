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
  // bgonClick

  const deletePost = () => {
    console.log("delete button is clicking ");
    dbService
      .deletePost(post.$id)
      .then(() => {
        bucketService.deleteImage(post.blogImage);
        navigate("/");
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
    <div className="w-[90%] mx-auto py-8">
      <div className="bg-blue-800 flex px-4 py-1.5 justify-center items-center">
        <div className="author-details w-full bg-dgreen-400 flex gap-2 text-base font-medium text-gray-600 ">
          <div className="h-6.5 w-6.5">
            <img
              src="../../public/author-sign-svgrepo-com.svg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-medium text-base">{userData.name}</p>
        </div>
        {isAuther && (
          <div className="Author-btn flex gap-2">
            <Link to={`/edit-post/${post.$id}`}>
              <Button bgColor="bg-white" textColor="text-black" className=" text-center  px-8  rounded-full hover:bg-black hover:text-white border-2 hover:border-transparent ease-in">Edit</Button>
            </Link>
            <Button bgColor="bg-black"  className="hover:bg-white hover:text-black border-2 border-transparent hover:border-black" textColor="text-white px-8 rounded-full " onClick={deletePost}>
              Delete
            </Button>
          </div>
        )}
      </div>
      <div className="blog-content-image flex justify-between w-full ">
        <div className="w-full py-4 px-4">
          <h1 className="text-5xl font-bold">{post.title}</h1>
          <h1 className="subTitle text-2xl my-3 font-medium text-gray-500">
            {parse(post.content.substring(0, 100))}...
            
          </h1>
          <div className="mt-8 py-8 px-4 pt-25  border-t  border-gray-200">
            <div className={` text-center my-auto   bg-gray-100/50 h-140`}>
              <img
                src={`${bucketService.showImage(post.blogImage)}`}
                alt={post.title}
                className="object-contain w-full h-full rounded-lg"
              />
            </div>
            <div className="content text-xl text-balance leading-10 font-serif pt-25 mb-4 ">
              {parse(post.content)}
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam et
              cupiditate laborum debitis! Cupiditate fugiat sit, nisi est at
              eligendi, assumenda animi repellat iure consectetur beatae et
              eius. Nulla doloribus perspiciatis tenetur harum quia animi minus
              ullam, reprehenderit suscipit ipsum fuga sunt, repellendus optio
              dolore magni, placeat hic. Repudiandae beatae vel vitae doloribus
              molestiae velit, dolor reiciendis incidunt nulla in molestias rem
              dolorum tempora deleniti consectetur sint expedita maxime
              perferendis possimus facilis. Tempora dolorum voluptates, maxime
              sit nisi, minima laudantium libero,pit nesciunt temporibus
              explicabo laboriosam dolore, eos a tempora tenetur. Earum
              perspiciatis corrupti illum asperiores numquam qui obcaecati modi
              veritatis, temporibus quas magnam, quos debitis quasi! Harum
              suscipit incidunt perferendis officiis nesciunt modi velit, fugiat
              tenetur facere soluta sint alias ullam qui molestiae laudantium
              optio temporibus, maxime ducimus iure consequuntur quis assumenda!
              Harum, totam? Dicta amet illo voluptatem doloribus, repellendus
              vitae ad mollitia quos eos nisi libero distinctio enim minus
              eligendi aspernatur quia ipsa atque magni illum. Temporibus
              dolores reprehenderit hic reiciendis ipsum eos commodi officia
              mollitia sequi et possimus vero, inventore assumenda rerum,
              voluptate officiis eveniet tenetur itaque cumque, amet
              exercitationem sint nobis nihil! Cumque unde ratione saepe
              veritatis dolore et veniam reiciendis, molestias itaque aut amet
              porro, deserunt ex eaque aliquam accusamus dolorem eos nisi
              aliquid tempora sunt, culpa perferendis? Voluptas iste error
              provident iure reprehenderit corrupti consequuntur, quasi minus at
              perspiciatis eaque rerum, sequi quaerat cum? Saepe, commodi
              quaerat. Aperiam architecto quas ea molestiae. Facilis odio,
              cupiditate quos deleniti at quae deserunt quod ad, inventore est
              officiis unde possimus. Veritatis odio voluptatibus ea quidem
              earum similique neque recusandae exercitationem facilis,
              laboriosam, eos fugiat nihil tempore officiis. Neque mollitia
              animi sequi culpa optio distinctio esse quasi officia blanditiis
              rerum, impedit sunt incidunt laudantium consectetur eos iste quae
              beatae iusto nesciunt excepturi architecto dicta magnam eveniet
              possimus! Eius veritatis voluptatum modi asperiores perspiciatis
              qui possimus laudantium suscipit voluptatem deleniti unde
              excepturi in magni eaque nostrum ad corporis id voluptates veniam
              officia, quisquam facilis ratione. Qui nostrum quidem rerum
              exercitationem ad quae aut ratione officia nobis nisi, esse atque,
              impedit beatae ut, ipsum eaque veniam illum vel. Optio quidem
              necessitatibus eveniet recusandae eligendi. Molestiae obcaecati
              tempora, corrupti laudantium nobis sapiente hic ea error quia
              dolor ipsum? Corrupti voluptate asperiores pariatur nulla
              deserunt. Ab nostrum cumque asperiores temporibus?
            </div>
          </div>
        </div>

        {/* <div className={`w-[40%] text-center my-auto   bg-amber-400 h-140`}>
          <img
            src={`${bucketService.showImage(post.blogImage)}`}
            alt={post.title}
            className="object-contain w-full h-full rounded-lg"
          />
        </div> */}
      </div>
    </div>
  ) : (
    <div>Loading...</div>
  );
};

export default PostDetailComp;
