import { request } from "@playwright/test";
import { RestAPI } from "../utils/RestAPI";

export class CommonAPICalls{
    constructor(){
        this.restAPICall = new RestAPI();
    }

    async getUserList(url, pageNumber){
        const apiContext = await request.newContext();
        return await this.restAPICall.getUserList(apiContext, url,pageNumber);
    }
}