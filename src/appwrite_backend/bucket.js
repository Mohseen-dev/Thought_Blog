import { Client,ID,Storage } from "appwrite";
import {devEnv} from '../importSimple.js'

export class appWriteBucketService{
    client = new Client();
    bucket;

    constructor(){
        this.client.setEndpoint(devEnv.appWrite_endPoint).setProject(devEnv.appWrite_projectId)
        this.bucket = new Storage(this.client);
    }

    async uploadImage(file){
        // console.log("image file in bucket backed check file content :: ",file)
        try {
            return await this.bucket.createFile({
                bucketId:devEnv.appWrite_bucketId,
                fileId:ID.unique(),
                file:file
            })
            
        } catch (error) {
            console.log("appwrite service :: bucket :: uploadImage :: error :",error)
            
        }
    }
     showImage(fileId){
        // console.log("bucket service showImage method is calling and data from caller is ::",fileId)
        try {
             return this.bucket.getFileView({
                bucketId:devEnv.appWrite_bucketId,fileId:fileId
            })
            
        } catch (error) {
            console.log("appwrite service :: bucket :: showImage :: error : ",error)
        }
    }
    async deleteImage(fileId){
        try {
            await this.bucket.deleteFile({bucketId:devEnv.appWrite_bucketId,fileId:fileId})
            
        } catch (error) {
            console.log("appwrite service :: bucket :: deleteImage :: error :",error)
            
        }
    }
}
const bucketService = new appWriteBucketService();
export default bucketService;