

import {expect, test} from'@playwright/test'
import { Objectmanger } from '../Pages/Objectmanger'
import data from '../Utils/data.json';


test('Verify login with valid credentials', async({page})=>{
await page.goto('https://www.demoblaze.com/')
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.Logincredential.username,data.Logincredential.password);
await objmng.Login.ClickOnLoginBtn()
await expect(page.locator('#nameofuser')).toBeVisible();
await expect(page.locator('#nameofuser')).toContainText('Welcome Peelu');
  });



test(' Verify login with invalid username and valid password' ,async({page})=>{
await page.goto('https://www.demoblaze.com/')
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.invalidUsername.username,data.invalidUsername.password);
page.on('dialog', async(alerttext)=>{
    const alertmessage= await alerttext.message();
    expect(alertmessage).toEqual("User does not exist.")
    await alerttext.accept();
})
await objmng.Login.ClickOnLoginBtn();



})

test('Verify login with valid username and invalid password' ,async({page})=>{
await page.goto('https://www.demoblaze.com/')
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.invalidPassword.username,data.invalidPassword.password);
page.on('dialog', async(alerttext)=>{
    const alertmessage= await alerttext.message();
    expect(alertmessage).toEqual("User does not exist.")
    await alerttext.accept();
})
await objmng.Login.ClickOnLoginBtn();


})

test('Verify login with invalid username and invalid password', async({page})=>{
await page.goto('https://www.demoblaze.com/')
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.invalidnamePword.username,data.invalidnamePword.password);
page.on('dialog',async(alertmsg)=>{
const message= alertmsg.message();
expect(message).toEqual("User does not exist.");
await alertmsg.accept();
})
await objmng.Login.ClickOnLoginBtn();
})

test('verify logout with valid credentials',async ({page})=>{
await page.goto('https://www.demoblaze.com/')
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.Logincredential.username,data.Logincredential.password);
await objmng.Login.ClickOnLoginBtn()
await expect(page.locator('#nameofuser')).toBeVisible();
await expect(page.locator('#nameofuser')).toContainText('Welcome Peelu');
await objmng.Login.ClickOnLogout();


})