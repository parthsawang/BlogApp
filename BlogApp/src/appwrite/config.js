import conf from "../conf/conf.js";
import { Client, Account, ID, Databases , Storage , Query } from "appwrite";

export class Service{
    
    client = new Client();
    database;
    bucket;

 constructor(){
      this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
            this.database = new Databases(this.client);
            this.bucket = new Storage(this.client);      
 }

  async createPost({title , slug , content,featuredImage,status}){
        try {
        return await this.database.createDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionID,
            ID.unique(),
            {
                title,
                slug,
                content,
                featuredImage,
                status,
                userId,

            }
            
        );
    } catch (error) {
        throw error;
    }
  }

  async updatePost(slug,{title ,content,featuredImage,status, userId}){
           try {
        return await this.database.updateDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionID,
            slug,
           
            {
                title,
                slug,
                content,
                featuredImage,
                status,
                userId,

            }
            
        );
    } catch (error) {
        throw error;
    }
  }
  
  async deletePost(slug,{title,content,featuredImage,status,}){
     try {
        return await this.database.deleteDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionID,
            slug,
           
            {
                title,
                slug,
                content,
                featuredImage,
                status,
                userId,

            }
            
        );
    } catch (error) {
        throw error;
        return false
    }
  }

  async getPost(slug){
    try {
        return await this.database.getDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionID,
            slug,
           
            {
                title,
                slug,
                content,
                featuredImage,
                status,
                userId,

            }
            
        );
    } catch (error) {
        throw error;
        return false
    }
  }

  async getPost(quires =  [Query.equal("status","active"),Query.limit(5)]){
    try {
        return await this.database.listDocuments(
            confirm.appwriteDatabaseId,
            conf.appwriteCollectionID,
            quires,
            100,
            0,
            "createdAt"

        )
    } catch (error) {
        throw error;
        return false;
    }
  }

  // file upload services 

  async uploadFile(file){
    try {
        return await this.bucket.createFile(
            conf.appwriteBucketId,
            ID.unique(),
            file,
        )
    } catch (error) {
        console.log(error,"Appwrite error ");
        return false;
    }
  }

  async deleteFile(fileId){
    try {
        return await this.bucket.deleteFile(
            conf.appwriteBucketId,
            fileId
        )
    } catch (error) {
      console.log(error);
    }
  }

  getFilePreview(fileId){
    return this.bucket.getFilePreview(
        conf.appwriteBucketId,
        fileId
    )
  }
}


const service = new Service()
export default services