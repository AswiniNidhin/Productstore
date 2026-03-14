import {test, Page,expect} from '@playwright/test'
import { Objectmanger } from '../Pages/Objectmanger'
import data from '../Utils/data.json'

//7. Login with valid credentials -> Select a product -> Add to Cart -> Click "ok" on the popup

test('Verify user can login ,add product to cart and accept confirmation popup',async({page})=>{
await page.goto('https://www.demoblaze.com/');
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.Logincredential.username,data.Logincredential.password);
await objmng.Login.ClickOnLoginBtn()
await expect(page.locator('#nameofuser')).toBeVisible();
await expect(page.locator('#nameofuser')).toContainText('Welcome Peelu');
//add product to the cart and confirm pop up
const Product=objmng.getProductPage();
await objmng.Productpageobj.selectedProduct();
await objmng.Productpageobj.addProductToCart();
await page.pause();
  })

/*Login with valid credentials -> Select a product under Phones->
 Add to Cart -> Click "ok" on the popup -> Add details -> Purchase*/

test('verify login,add product,accept pop up ,add detailes and purchase' , async({page})=>{
await page.goto('https://www.demoblaze.com/');
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.Logincredential.username,data.Logincredential.password);
await objmng.Login.ClickOnLoginBtn()
await expect(page.locator('#nameofuser')).toBeVisible();
await expect(page.locator('#nameofuser')).toContainText('Welcome Peelu');
//add product to the cart and confirm pop up
const Product=objmng.getProductPage();
await objmng.Productpageobj.selectedProduct();
await objmng.Productpageobj.addProductToCart();
//go to cart and purchase
const cart=objmng.getCartPage();
await objmng.cartPageObj.navigatetocartPage();
await objmng.cartPageObj.placetheorder();
await objmng.cartPageObj.enterOrderDetails(data.enterorderdetails.name,data.enterorderdetails.country,data.enterorderdetails.city,data.enterorderdetails.creditcard,data.enterorderdetails.month, data.enterorderdetails.year);
await objmng.cartPageObj.confirmPurchase();
await page.pause();
})


 // 9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart 
test.only('Verifylogin,add product-monitors,add to cart,click on pop up add detail and purchase', async({page})=>
{
await page.goto('https://www.demoblaze.com/');
const objmng=new Objectmanger(page);
const Login=objmng.getLoginPage();
await objmng.Login.clickOnLoginBtnFrmHomepge();
await objmng.Login.EnterLoginUnameAndPword(data.Logincredential.username,data.Logincredential.password);
await objmng.Login.ClickOnLoginBtn()
await expect(page.locator('#nameofuser')).toBeVisible();
await expect(page.locator('#nameofuser')).toContainText('Welcome Peelu');
await objmng.Productpageobj.navigateToMonitor();
await objmng.Productpageobj.addProductMonitor();
await objmng.Productpageobj.addProductToCart();
await objmng.Productpageobj.addMonitorTocart();
await objmng.cartPageObj.navigatetocartPage();
await objmng.cartPageObj.placetheorder();
await objmng.cartPageObj.enterOrderDetails(data.enterorderdetails.name,data.enterorderdetails.country,data.enterorderdetails.city,data.enterorderdetails.creditcard,data.enterorderdetails.month, data.enterorderdetails.year);
await objmng.cartPageObj.confirmPurchase();
await page.pause();

})
 
 











