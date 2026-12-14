const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../tests/pages/LoginPage');


test('Add To Cart', async ({ browser }) => {
    let lowestPrice;
    let highestPrice;
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.saucedemo.com/");

    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');


    await page.waitForLoadState('networkidle');
    const productList = page.locator(".inventory_item_description ");
    // await productList.first().waitFor();
    const count = await productList.count();
    console.log(count);

    const productName = await productList.locator("a").allTextContents();
    console.log(productName);

    let prices = [];
    let price1 = [];
    for (let i = 0; i < count; i++) {
        const orgprice = await productList.nth(i).locator("div.inventory_item_price").textContent();
        //price = parseFloat(orgprice.split("$")[1].trim());
        let price = parseFloat(orgprice.split("$")[1].trim());
        console.log(price);
        price1.push(price);

        prices.push(price);
    }

    console.log(prices);
    console.log(Math.min(...prices));
    console.log(Math.max(...prices));
    const minValue = Math.min(...prices);
    const maxValue = Math.max(...prices);
    const prds = [];
    for (let i = 0; i < count; i++) {
        //console.log(price1);
        if (price1[i] === minValue || price1[i] === maxValue) {
            const prd = await productList.nth(i).locator("a").textContent();
            prds.push(prd);

            await productList.nth(i).locator("text = Add to cart").click();


        }
    }
    console.log(prds);
    const values = [];

    await page.locator(".shopping_cart_link").click();
    await page.waitForLoadState('networkidle');
    for (let i = 0; i < prds.length; i++) {
        await expect(page.locator(".cart_item div.inventory_item_name").nth(i)).toHaveText(prds[i]);
        const txt = await page.locator(".cart_item div.inventory_item_price").nth(i).textContent();
        const value = await txt.split("$")[1].trim();
        values.push(value);
        // await page.locator.
    }

    const maxCost = Math.max(...values);
    for (let i = 0; i < values.length; i++) {
        const prds1 = (await page.locator(".cart_item div.inventory_item_price").nth(i).textContent()).split('$')[1].trim();
        console.log(prds1);
        if (prds1 === values[i]) {
            await page.getByRole("button", { name: "Remove" }).nth(i).click();
            break;
        }
    }

    await page.getByRole("button", { name: "Continue Shopping" }).click();
    console.log(productName);
    console.log(productName.sort());
    const sortedProduct = productName.sort();
    const lastSorted = sortedProduct[sortedProduct.length - 1];
    console.log(lastSorted);
    //const toclick = page.locator(".inventory_item_description div.inventory_item_name").filter({ has: page.getByText(lastSorted, { exact: true }) });
    const toclick = page.locator(".inventory_item")
        .filter({ has: page.getByText(lastSorted, { exact: true }) });
    await toclick.getByRole("button", { name: "Add to cart" }).click();
    //  sortedProduct.lastIndexOf().getByRole("button", { name: "Add to cart" }).click();
    await page.locator(".shopping_cart_link").click();
    await page.waitForLoadState('networkidle');

    //  await page.pause();

    await page.getByRole('button', { name: "Checkout" }).click();
    await page.getByPlaceholder("First Name").fill("Prabhu");
    await page.getByPlaceholder("Last Name").fill("S");
    await page.getByPlaceholder("Zip/Postal Code").fill("608087");

    await page.getByRole('button', { name: "Continue" }).click();

    await page.getByRole('button', { name: "Finish" }).click();

    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");

    await page.locator(".shopping_cart_link").click();
    await expect(page.locator(".cart_item div.inventory_item_name")).toHaveCount(0);
    await page.locator("#react-burger-menu-btn").click();
    await page.locator("#logout_sidebar_link").click();

})
