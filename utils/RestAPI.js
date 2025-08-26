import { expect } from "@playwright/test";

export class RestAPI {

    async getUserList(request, url, pageNumber){
        const restUrl =url+ pageNumber;
        expect(restUrl, 'Url value must be set').toBeTruthy();
        const response = await request.get(restUrl, {
            headers : {
                'x-api-key':'reqres-free-v1'
            },
            ignoreHTTPSerrors: true,
        });
        expect(response.status()).toBe(200);
        let result = await response.body().then(b=> { let result = JSON.parse(b.toString()); return result;});
        result = JSON.parse(JSON.stringify(result));
        
        console.log(result)

        expect(result.page).toBe(pageNumber)
        return result;
    }


}