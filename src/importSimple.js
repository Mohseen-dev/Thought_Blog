export const devEnv = {
    appWrite_projectId:String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appWrite_endPoint:String(import.meta.env.VITE_APPWRITE_ENDPOINT),
    appWrite_dbId:String(import.meta.env.VITE_DATABASE_ID),
    appWrite_collectionId:String(import.meta.env.VITE_COLLECTION_ID),
    appWrite_bucketId:String(import.meta.env.VITE_BUCKET_ID),
    
}
// console.log("for testing env",devEnv.appWrite_bucketId)