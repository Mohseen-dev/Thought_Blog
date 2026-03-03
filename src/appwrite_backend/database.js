import { Client, Databases, ID, Query } from "appwrite";
import { devEnv } from "../importSimple";

export class appWriteDatabaseService {
  client = new Client();
  database;

  constructor() {
    this.client
      .setEndpoint(devEnv.appWrite_endPoint)
      .setProject(devEnv.appWrite_projectId);
    this.database = new Databases(this.client);
  }

  async createPost({ title, slug, content, status, blogImage, userId,author }) {
    try {
      return await this.database.createDocument({
        databaseId: devEnv.appWrite_dbId,
        collectionId: devEnv.appWrite_collectionId,
        documentId: slug,
        data: {
          title: title,
          slug: slug,
          content: content,
          status: status,
          blogImage: blogImage,
          userId: userId,
          author:author,
        },
      });
    } catch (error) {
      console.log(
        "appWrite service :: database :: createPost :: error :",
        error,
      );
    }
  }

  async getPost(slug) {
    try {
      return await this.database.getDocument({
        databaseId: devEnv.appWrite_dbId,
        collectionId: devEnv.appWrite_collectionId,
        documentId: slug,
      });
    } catch (error) {
      console.log("appWrite service :: database :: getPost :: error :", error);
    }
  }

  async getAllPosts() {
    try {
      return await this.database.listDocuments({
        databaseId: devEnv.appWrite_dbId,
        collectionId: devEnv.appWrite_collectionId,
        queries: [Query.equal("status", "active")],
      });
    } catch (error) {
      console.log(
        "appWrite service :: database :: getAllPost :: error:",
        error,
      );
    }
  }
  async getActualAllPosts(){
    try {
      return await this.database.listDocuments({
        databaseId:devEnv.appWrite_dbId,
        collectionId:devEnv.appWrite_collectionId,
  
      })
    } catch (error) {
      console.log(error)
      
    }
  }

  async updatePost(postId, { title, slug,content, status, blogImage }) {
    try {
        return await this.database.updateDocument({
          databaseId: devEnv.appWrite_dbId,
          collectionId: devEnv.appWrite_collectionId,
          documentId: postId,
          data: {
            title:title,
            content:content,
            status:status,
            blogImage:blogImage,
            slug:slug
          },
        })
    } catch (error) {
        console.log("appWrite service :: database :: updatePost :: error :",error)
    };
  }

  async deletePost(postId){
   try {
     await this.database.deleteDocument({
         databaseId:devEnv.appWrite_dbId,
         collectionId:devEnv.appWrite_collectionId,
         documentId:postId,
     })
   } catch (error) {
    console.log("appWrite service :: database :: deletePost :: error :",error)
   }
  }
}
const dbService = new appWriteDatabaseService();
export default dbService;
