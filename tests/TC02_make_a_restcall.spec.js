import test from "@playwright/test";
import { CommonAPICalls } from "../pages/commonAPICalls";

let commonAPICalls;
var url = process.env.restUrl;
var page = 3;

test.beforeEach(async () => {
    commonAPICalls = new CommonAPICalls();
})

let userList;

test.describe('Run rest apis for practice', { annotation: {
        type: 'api',
        description: 'get and post calls' },}, () => {

    test('get call', async () => {
        userList = await commonAPICalls.getUserList(url, page)
    });

});