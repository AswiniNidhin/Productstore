import{test,Page, Locator, expect} from '@playwright/test'

export class cart{
clickPlaceOrder:Locator;
clickOnCart:Locator;
nameField:Locator;
countryField:Locator;
cityField:Locator;
CreditcardField:Locator;
monthField:Locator;
yearField:Locator;
purchaseButton:Locator;
OkButton:Locator;
page:Page;

 constructor(page:Page){
    this.page=page;
    this.clickOnCart=page.locator('#cartur');                    //getByRole('link',{name:'Cart'});
    this.clickPlaceOrder=page.locator('.btn.btn-success:has-text("Place Order")');
    this.nameField=page.locator('#name');
    this.countryField=page.locator('#country');
    this.cityField=page.locator('#city');
    this.CreditcardField=page.locator('#card');
    this.monthField=page.locator('#month');
    this.yearField=page.locator('#year');
    this.purchaseButton=page.locator('button[onclick="purchaseOrder()"]');
    this.OkButton=page.locator('//button[@class="confirm btn btn-lg btn-primary"]');
 }

  async navigatetocartPage(){
    await this.clickOnCart.click();
}
async placetheorder(){
    await this.clickPlaceOrder.click();
}
async enterOrderDetails(nameField:string,countryField:string,cityField:string,
    CreditcardField:string,monthField:string, yearField:string, ){
    
        await this.nameField.fill(nameField);
        await this.countryField.fill(countryField);
        await this.cityField.fill(cityField);
        await this.CreditcardField.fill(CreditcardField);
        await this.monthField.fill(monthField);
        await this.yearField.fill(yearField);
}
async confirmPurchase(){
    await this.purchaseButton.click();
    const msg=await expect(this.page.getByText("Thank you for your purchase!")).toBeVisible();
    console.log(msg);
    await this.OkButton.click()
}
    
}