import { Client, Databases, ID, Account } from "appwrite";
import conf from '../conf/conf'

export class AuthService {

    client = new Client()
    account

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)

        this.account = new Account(this.client)
    }


    async signUp({ email, password, name }) {

        try {

            const userAccount = await this.account.create(ID.unique(), email, password, name)

            if (userAccount) {
                await this.login({ email, password })
            } else {
                return userAccount
            }

        } catch (error) {
            throw error
        }


    }


    async login({ email, password }) {

        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error
        }
    }


    async getCurrentUser() {

        //We can improve the code by making sure the user is logged in already

        try {
            return await this.account.get() 

        } catch (error) {
            console.log("Munda ni aiga")
            throw error
        }
    }

    async logOut() {
        try {
            return await this.account.deleteSession('current')

        } catch (error) {
            throw error
        }
    }

}


const authService = new AuthService()
export default authService