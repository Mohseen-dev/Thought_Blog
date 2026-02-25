import { Account, Client, ID } from "appwrite";
import { devEnv } from "../importSimple.js";

export class authServiceClass {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(devEnv.appWrite_endPoint)
      .setProject(devEnv.appWrite_projectId);

    this.account = new Account(this.client);
  }

  async createAccount({ name, email, password }) {
    try {
      const userAccount = await this.account.create({
        userId: ID.unique(),
        email: email,
        password: password,
        name: name,
      });

      if(userAccount){
        return this.authLogin({email,password})
      }else{
        return userAccount
      }
      // calling login method for better user experience
      // if (userAccount) {
      //   return this.authLogin({email,password})
      //   // try {
      //   //   return this.authLogin({ email, password });
      //   // } catch (error) {
      //   //   console.log(
      //   //     "appWrite service :: auth :: createAccount :: authlogin calling :: error :",
      //   //     error,
      //   //   );
      //   }
      // } else return userAccount;
    } catch (error) {
      console.log("appWrite service :: auth :: createAccount :: error ", error);
    }
  }

  async authLogin({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession({
        email: email,
        password: password,
      });
    } catch (error) {
      console.log("appWrite service :: auth :: authLogin :: error ", error);
    }
  }

  async getActiveUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("appwrite servive :: auth :: getActiveUser :: error ", error);
    }
    return null;     
  }

  async authLogout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.log("appwrite service :: auth :: authLogout :: error :", error);
    }
  }
}

const authService = new authServiceClass();
export default authService;
