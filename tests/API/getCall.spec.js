import { test, expect, request } from "@playwright/test";

test("Lets test our first Get api", async () => {

    const apiContext = await request.newContext();
    const restUrl = "https://reqres.in/api/users?page=2";
    expect(restUrl, 'Url value must be set').toBeTruthy();
    const response = await apiContext.get(restUrl, {
        headers: {
            'x-api-key': 'reqres-free-v1'
        },
        ignoreHTTPSerrors: true,  // to tell ignore if there are any certificate issues.
    });
    expect(response.status()).toBe(200);
    let result = await response.json();
    //result = JSON.parse(JSON.stringify(result));

    console.log(result)

    expect(result.page).toBe(2)
});

test("Post api", async () => {

    const apiContext = await request.newContext();
    const restUrl = "https://reqres.in/api/users";
    expect(restUrl, 'Url value must be set').toBeTruthy();
    const response = await apiContext.post(restUrl, {
        headers: {
            'x-api-key': 'reqres-free-v1'
        },
        data: {
            "name": "morpheus",
            "job": "leader"
        },

    });
    expect(response.status()).toBe(201);
    let result = await response.json();
    //result = JSON.parse(JSON.stringify(result));
    console.log(result)

    expect(result.createdAt).not.toBeNull();
});

test("Put api", async () => {

    const apiContext = await request.newContext();
    const restUrl = "https://reqres.in/api/users/2";
    expect(restUrl, 'Url value must be set').toBeTruthy();
    const response = await apiContext.put(restUrl, {
        headers: {
            'x-api-key': 'reqres-free-v1'
        },
        data: {
            "name": "morpheus",
            "job": "zion resident"
        },

    });
    expect(response.status()).toBe(200);
    let result = await response.json();

    
    //result = JSON.parse(JSON.stringify(result));
    console.log(result)

    expect(result.updatedAt).not.toBeNull();
});
