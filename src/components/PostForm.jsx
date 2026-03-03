import { useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import dbService from "../appwrite_backend/database";
import bucketService from "../appwrite_backend/bucket";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
  InputComp,
  Button,
  SelectComp,
  RTE,
} from "../components/indexComponents";

const PostForm = ({ post }) => {
  // console.log("post form me aayi post details", post);
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  console.log(
    "postform mein try two fetch userdata from state :: userDarta ::",
    userData,
  );

  const { register, handleSubmit, watch, setValue, getValues, control, reset } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });
  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        content: post.content,
        status: post.status,
      });
    }
  }, [post, reset]);

  // console.log("form data ", getValues());
  //   const [post, setPost] = useState({});
  //   const { slug } = useParams();

  const postFormSubmitHandler = async (data) => {
    // console.log("postFormSumibt :: data ::", data);
    if (post) {
      // update exit post
      var fileId;
      if (data.blogImage[0]) {
        await bucketService.deleteImage(post.blogImage);
        const file = await bucketService.uploadImage(data.blogImage[0]);
        fileId = file;
      }
      const updatePost = await dbService.updatePost(post.$id, {
        ...data,
        blogImage: fileId !== undefined ? fileId.$id : post.blogImage,
      });
      if (updatePost) {
        navigate(`/post/${updatePost.$id}`);
      }
    } else {
      try {
        // new post handler
        const image = data.blogImage[0];
        const blogImage = await bucketService.uploadImage(image);
        // console.log(
        //   "after uploading image in bucket ,check what is response is coming",
        //   blogImage,
        // );
        // console.log("upload image file is here :",blogImage);
        // const blogImage =
        //   data.blogImage && (await bucketService.uploadImage(data.blogImage));

        const newPost = await dbService.createPost({
          ...data,
          blogImage: blogImage ? blogImage.$id : undefined,
          userId: userData.$id,
          author:userData.name
        });
        console.log("new post is here :: ", newPost);

        if (newPost) {
          navigate(`/post/${newPost.$id}`);
        }
      } catch (error) {
        console.log("PostForm :: create POst :: error ", error);
      }
    }
  };

  const slugTransform = useCallback((value) => {
    return value.trim().toLowerCase().replace(/\s+/g, "-");
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    <div className="w-[80%] mx-auto bg-red-500">
      <form  onSubmit={handleSubmit(postFormSubmitHandler)}>
        <div className="inputContainer flex w-full bg-blue-400  ">
          <div className="inputDiv flex flex-col w-[60%] bg-amber-600 pb-17">
            <InputComp
              label={"Title "}
              type="text"
              placeholder="Blog Title"
              {...register("title", { required: true })}
              className="flex flex-col gap-2"
              lableClassName="text-sm font-semibold mt-3"
            />
            <InputComp
              label={"Slug"}
              type="text"
              placeholder="slug"
              {...register("slug", { required: true })}
              onInput={(e) =>
                setValue("slug", slugTransform(e.currentTarget.value), {
                  shouldValidate: true,
                })
              }
              className="flex flex-col gap-2"
              lableClassName="text-sm font-semibold mt-3"
              readOnly
            />
            <SelectComp
              options={["active", "private"]}
              lableClassName="text-sm font-semibold mt-3"
              label={"Status "}
              

              placeholder={"Select Status"}
              {...register("status", { required: true })}
            />
          </div>
          <div className="imageuploadDiv w-[30%] bg-teal-500 m-auto">
            <InputComp
          type="file"
          // label={"Image : "}
          placeholder="Upload Image"
          inputClassName="py-20"
          accept="image/png, image/jpg ,image/jpeg,image/gif"
          {...register("blogImage", { required: !post })}
        />
            
          </div>
        </div>
        <div className="EditorContainer w-full mt-3 bg-fuchsia-800">
          <RTE
          
          label={"Content "}
          name={"content"}
          control={control}
          editorDefaultValue={getValues("content")}
        />

        </div>
        <div className="buttonContainer flex bg-amber-700 mt-3 ">
          <Button type="submit" bgColor={post ? "bg-green-500" : "bg-black"} 
                className="my-6 text-center mx-auto px-8  rounded-full border-2 border-transparent hover:bg-white hover:text-black hover:border-black ease-out">
          {post ? "Update" : "Submit"}
        </Button>

        </div>
      </form>
    </div>
  );
};

export default PostForm;

{
  /* <div className="form-contaier">
        <form onSubmit={handleSubmit(postFormSubmitHandler)}>
      <div className="">
        <div className="inputUpperContainer flex  ">
          <InputComp
          label={"Title : "}
          type="text"
          placeholder="Blog Title"
          {...register("title", { required: true })}
        />
        <InputComp
          label={"Slug : "}
          type="text"
          placeholder="slug"
          {...register("slug", { required: true })}
          onInput={(e) =>
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            })
          }
          readOnly
        />
        </div>
        
      </div>
      <div className="flex">
        <SelectComp
          options={["active", "private"]}
          label={"Stauts : "}
          placeholder={"Select Status"}
          {...register("status", { required: true })}
        />
        <InputComp
          type="file"
          label={"Image : "}
          placeholder="Upload Image"
          accept="image/png, image/jpg ,image/jpeg,image/gif"
          {...register("blogImage", { required: !post })}
        />
        {post && post.blogImage ? (
          <div className="w-full mb-4">
            <img
              src={`${bucketService.showImage(post.blogImage)}`}
              alt={`${post.title}`}
            />
          </div>
        ) : null}
        
        
      </div>
      <div className="EditorContainer">
          <RTE
          label={"Content : "}
          name={"content"}
          control={control}
          editorDefaultValue={getValues("content")}
        />
        </div>
    </form>

      </div>
      <div className="button-container">
        <Button type="submit" bgColor={post ? "bg-green-500" : "bg-blue-500"}>
          {post ? "Update" : "Submit"}
        </Button>

      </div> */
}
