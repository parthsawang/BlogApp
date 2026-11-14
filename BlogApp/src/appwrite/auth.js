
import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        
        this.client
            .setEndpoint(conf.appwriteUrl)

            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
    }

    // Create Account Sign IN
    async createAccount({ name, email, password }) {
        try {
            const user = await this.account.create({
                userId: ID.unique(),
                name,
                email,
                password,
            });

            if (user) {
                //call another method 
                return this.loginIn({ email, password })
            } else {
                return user
            }

        } catch (error) {
            throw error;
        }
    }

    //Login In 
async loginIn({email, password}) {
        const result = await this.account.createEmailPasswordSession({
            email: 'email@example.com',
            password: 'password'
        })
    }

    // check user login or not 
    async getLoggedInUser() {
        try {
            return await this.account.get();
        } catch (error) {
            throw error;
        }

        return null;
    }

    //Logout Out session 
    async logOut() {
        try {
            return await this.account.deleteSessions()
        } catch (error) {
            throw error
        }
    }

}



const authServices = new AuthService();

export default authServices;
