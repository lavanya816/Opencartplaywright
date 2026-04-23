import{Page, Locator} from '@playwright/test';

class LoginPage{
    // 1.declare the variables Page, Myaccount,Register, Login, search text, search button
    private readonly page:Page;
    private readonly myAccountLink:Locator;
    private readonly login:Locator;
    private readonly register:Locator;
    private readonly searchBox:Locator;
    private readonly searchButton:Locator;

    // 2.constructor
    constructor(page:Page)
    {
    this.page=page;
    this.myAccountLink=this.page.locator('span:has-text("My Account")');
    this.register=this.page.getByRole('link', { name: 'Register' });
    this.login=this.page.getByRole('link', { name: 'Login' });
    this.searchBox=this.page.getByRole('textbox', { name: 'Search' })
    this.searchButton=this.page.locator("//button[@class='btn btn-default btn-lg']");
    }
    // 3.action methods
    // Myaccount
    async clickMyAccountLink():Promise<void>
    {
        await this.myAccountLink.click();
    }
// Register
    async clickregisterLink():Promise<void>
    {
        await this.register.click();
    }
// Login
    async clickLoginLink():Promise<void>
    {
        await this.login.click();
    }
// search text
 async enterSearchText():Promise<void>
    {
        await this.searchBox.fill('John');
    }
//  search button
 async clickSearchButton():Promise<void>
    {
        await this.searchButton.click();
    }
}                                                                    

