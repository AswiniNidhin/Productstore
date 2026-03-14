
import {expect, test} from '@playwright/test';
import { Objectmanger } from '../Pages/Objectmanger';
import data from '../Utils/data.json'


test("signup->enter data -> click signup ", async({page})=>{
await page.goto('https://www.demoblaze.com/')
const obManager=new Objectmanger(page);
const Sign=obManager.getSigninPage();
    await obManager.sign.clickOnSignup();
    await obManager.sign.enterUserNmaePassword(data.signupvalid.username, data.signupvalid.password);
const[dialog]= await Promise.all([
    page.waitForEvent('dialog'), 
    page.getByRole('button',{name:'Sign up'}).click()
    ])
console.log(dialog.message());
//assertion
expect (dialog.message()).toContain('This user already exist.');
await dialog.accept();
await page.pause();
})


test("Sign Up -> Enter Data -> Click Close", async({page})=>{
await page.goto('https://www.demoblaze.com/')
const obManager=new Objectmanger(page);
const sigin=obManager.getSigninPage();
await sigin.clickOnSignup();
await sigin.enterUserNmaePassword(data.signupvalid.username,data.signupvalid.password);
await sigin.clickOnClose();

})
