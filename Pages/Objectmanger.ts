import type {Page} from '@playwright/test'
import {signup} from './signup';
import { Login } from './Login';
import { Product } from './Product';
import { cart } from './cart';

export class Objectmanger{

page:Page;
 sign:signup;
 Login:Login;
Productpageobj:Product;
cartPageObj:cart;
constructor (page:Page){
    this.page=page;
    this.sign= new signup(page);
    this.Login=new Login(page);
    this.Productpageobj=new Product(page)
    this.cartPageObj=new cart(page)
}

getSigninPage(){
    return this.sign;
}
getLoginPage(){
    return this.Login;
}

getProductPage(){
    return this.Productpageobj;
}
getCartPage(){
    return this.cartPageObj;
}
}