import {test, expect} from '@playwright/test'

test.describe('Network inception', () => {

    test(' Use page.route', async({page}) => {
        await page.goto('http://localhost:5173')
        await page.getByTestId('login-username-input').fill('demo@cendi.test');
        await page.getByTestId('login-password-input').fill('demo-password');
        
        await page.route('**/auth/login', route => {
            route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbXI2b284anEwMDAwbHNuc2RmZjJqeDNlIiwiZW1haWwiOiJkZW1vQGNlbmRpLnRlc3QiLCJpYXQiOjE3ODg0NjY3NjUsImV4cCI6MTc4ODQ2ODU2NX0.qP30bKC6UorLtqLdKrfoQvG_RA4qUJL-S3ClZAC1vz8",
                    "user": {
                    "id": "cmr6oo8jq0000lsnsdff2jx3e",
                    "email": "demo@cendi.test"
    }
                })
            });
           
        });
         await page.getByTestId('login-submit-button').click();
    })
})

/*{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbXI2b284anEwMDAwbHNuc2RmZjJqeDNlIiwiZW1haWwiOiJkZW1vQGNlbmRpLnRlc3QiLCJpYXQiOjE3ODg0NjY3NjUsImV4cCI6MTc4ODQ2ODU2NX0.qP30bKC6UorLtqLdKrfoQvG_RA4qUJL-S3ClZAC1vz8",
    "user": {
        "id": "cmr6oo8jq0000lsnsdff2jx3e",
        "email": "demo@cendi.test"
    }
}
    */