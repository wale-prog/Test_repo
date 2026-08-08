import { test, expect } from "@playwright/test";


test.describe('First API test - Login', () => {

    let token: string;


    test('Verify that user is able to login', async({ request }) => {
        const response = await request.post('/api/auth/login', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': '*/*'
            },
            data: {
                "username": "shoprite_admin",
                "password": "changeme123"
            }
        });
        const resp = await response.json();
        console.log('The response body: ' + JSON.stringify(resp, null, 2));
        token = await resp.data.token
       
        expect(response.status()).toBe(200)
        
    });

    test('Get dashboard metric', async ({request}) => {
        console.log(`The token for the dashboard metrics is ${token}`)
        const response = await request.get('/api/metrics/dashboard', {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const resp = await response.json();
        console.log('The response of dashboard metrics: ' + JSON.stringify(resp, null, 2))
        expect(response.status()).toBe(200)
    })
})