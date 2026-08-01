import { test, expect } from "@playwright/test";


test.describe('First API test - Login', () => {

    test('Verify that user is able to login', async({ request }) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': '*/*'
            }
        })
        const resp = await response.json();
        expect(resp).toHaveProperty("id", 2)
        expect(resp).toHaveProperty("userId", 1)
        expect(resp).toHaveProperty("title")
        expect(resp).toHaveProperty("body")
        console.log('The response body: ' + JSON.stringify(resp))
        expect(response.status()).toBe(200)
        
    })
})