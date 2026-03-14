import {Locator, Page, expect} from '@playwright/test'

export class signup{

signup:Locator;
username:Locator;
password:Locator;
close:Locator;
page:Page;


constructor(page:Page){
this.page=page;    
this.signup= page.locator('#signin2');
this.username=page.locator('#sign-username');
this.password= page.locator('#sign-password');
const modal = page.locator('#signInModal');
//this.close = page.getByRole('button', { name: 'Close' });
this.close=page.getByRole('button', { name: 'Close' }).nth(1);
}

async clickOnSignup(timeout: number = 5000){
    await expect(this.signup).toBeVisible({ timeout });
    await expect(this.signup).toBeEnabled({timeout})
    this.signup.click();
}
async enterUserNmaePassword(username:string, password:string, timeout: number = 5000){
    await expect(this.username).toBeVisible({timeout})
    this.username.fill(username);
    await expect(this.password).toBeVisible({timeout})
    this.password.fill(password);
}

async clickOnClose(){

   // await expect(this.close).toBeVisible({timeout})
    //await expect(this.close).toBeEnabled({timeout})
    await this.close.click();
     const modal = this.page.locator('#signInModal');
    await expect(modal).toBeHidden()
}


}