import {Locator, Page,expect} from'@playwright/test'
//Verify login with valid credentials

export class Login{

click_Loginbtn:Locator;
Login_UnameInput:Locator;
Login_PwordInput:Locator;
LogingIn_btn:Locator;
Logout_Btn:Locator;
page:Page;


constructor(page:Page){
this.page=page;
this.click_Loginbtn= page.locator('#login2');
this.Login_UnameInput=page.locator('#loginusername');
this.Login_PwordInput=page.locator('#loginpassword');
this.LogingIn_btn=page.locator('button[onclick="logIn()"]');
this.Logout_Btn=page.getByRole('link',{name:'Log out'});
}

async clickOnLoginBtnFrmHomepge(){
    await this.click_Loginbtn.click();
}
 
async EnterLoginUnameAndPword(U_name:string, P_word:string){
    
await this.Login_UnameInput.fill(U_name);
await this.Login_PwordInput.fill(P_word);
}

async ClickOnLoginBtn(){
    await this.LogingIn_btn.click();
}


async ClickOnLogout(){

    await this.Logout_Btn.click();
   await  expect(this.Logout_Btn).toBeHidden();
    await expect(this.page.locator('#nameofuser')).toBeHidden();

}
}