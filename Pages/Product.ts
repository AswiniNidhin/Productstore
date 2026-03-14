
//7. Login with valid credentials -> Select a product -> Add to Cart -> Click "ok" on the popup
//8. Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
//9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase

import{Locator, Page, expect} from '@playwright/test'
export class Product{

    productSelected:Locator;
    addtocart:Locator;
    monitorpage:Locator;
    selectedMonitor:Locator;
    page:Page;
    constructor (page:Page

    ){
        this.page=page;
        this.productSelected=page.getByRole('link',{name:'Iphone 6 32gb'});
        this.addtocart=page.getByRole('link',{name:'Add to cart'});
        this.monitorpage=page.getByText('Monitors');
        this.selectedMonitor=page.getByRole('link',{name:'ASUS Full HD'});



    }

async selectedProduct(){
    await this.productSelected.click();
}
async addProductToCart(){

    this.page.on('dialog', async(addtocartalert)=>{
        const productaddedmsg=addtocartalert.message();
        console.log(productaddedmsg);
        expect(productaddedmsg).toEqual('Product added.');
        await addtocartalert.accept();

    })
    await this.addtocart.click();
}
async navigateToMonitor(){
    await this.monitorpage.click();
}
async addProductMonitor(){
   await this.selectedMonitor.click(); 
}
async addMonitorTocart(){
    this.page.on('dialog',async (productalert)=>{
       const productaddedalertmsg=productalert.message();
       console.log(productaddedalertmsg);
       expect(productaddedalertmsg).toEqual('Product added.');
       await productalert.accept();
    })
     await this.addtocart.click();
}
}