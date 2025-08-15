import { Client, Databases, ID, Account, Query, Storage } from "appwrite";
import conf from '../conf/conf'


export class Service {

    client = new Client()
    databases
    bucket

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)

        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)

    }


    async createPosts({ userId, title, content, featuredImage, slug, status }) {
        try {
            this.databases.createDocument(
                conf.appwriteDbId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        } catch (error) {
            throw error
        }
    }

    async updatePosts(slug, { content, featuredImage, title, status }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDbId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status
                }
            )
        } catch (error) {

        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDbId,
                conf.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            throw error;

        }
    }

    async getPost(slug) {
        try {

            return await this.databases.getDocument(
                conf.appwriteDbId,
                conf.appwriteCollectionId,
                slug
            )


        } catch (error) {
            throw error
        }
    }

    async getPosts() {
        try {

            return await this.databases.listDocuments(
                conf.appwriteDbId,
                conf.appwriteCollectionId,
                [
                    Query.equal('status', 'active')
                ]
            );


        } catch (error) {
            throw error
        }
    }


    //Dealing wth the files

    async uploadFile(file) {

        try {

            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )


        } catch (error) {
            throw error
        }

    }

    async deleteFile(fileId) {

        try {

            return await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )

        } catch (error) {
            throw error
        }

    }

    async getFileView(fileId) {

        try {

            return await this.bucket.getFileView(
                conf.appwriteBucketId,
                fileId, // fileId
                // token (optional)
            );

        } catch (error) {
            throw error
        }

    }





}

const user = new Service
export default user


