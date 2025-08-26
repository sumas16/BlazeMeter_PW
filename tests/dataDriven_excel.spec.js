import { expect, test } from '@playwright/test';

const ExcelJS = require('exceljs'); // referring the class exceljs using ExcelJS variable
const workbook = new ExcelJS.Workbook(); // workbook is the object of excelJS which calls workbook method

test(`Read excel data`, async function () {


    await workbook.xlsx.readFile('./tests/data/testdataExcel.xlsx'); // give exact path of the file
    const worksheet = workbook.getWorksheet('Sheet1'); // it holds the details of sheet1

    // Loop through each row (excluding header)
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, cellNumber) => {
            console.log(cell.value + " " + rowNumber + " " + cellNumber)

        })
    })
});

test('Write into excel file', async () => {
    await workbook.xlsx.readFile('./tests/data/testdataExcel.xlsx'); // give exact path of the file
    const worksheet = workbook.getWorksheet('Sheet1');
    const cell = worksheet.getCell(3, 2);
    cell.value = "Malaysia"

    await workbook.xlsx.writeFile('C:/Automation/BlazeMeter_PW/tests/data/testdataExcel.xlsx')
});

test("Download excel sheet ", async ({ page }) => {

    await page.goto("https://sheetjs.com/demo/table");

    const [download] = await Promise.all([
        page.waitForEvent('download'), // wait for download to start
        page.click('[value="Export to XLSX!"]')
    ]);
    // save into the desired path
    await download.saveAs('./tests/data/downloadExcel.xlsx');
});


test("Upload excel sheet ", async ({ page }) => {

    await page.goto("https://sheetjs.com/sql/");

    await page.setInputFiles('input[type="file"]', './tests/data/testdataExcel.xlsx');

    await expect(page.locator(".error")).toBeVisible();

});

test("Create excel sheet", async () => {

    const workbook1 = new ExcelJS.Workbook();
    const worksheet = workbook1.addWorksheet('Test Data');

    // Define columns
    worksheet.columns = [
        { header: 'ID'},
        { header: 'Name'},
        { header: 'Email'}
    ];

    // Add rows
    worksheet.addRow([1, 'Alice', 'alice@example.com']);
    worksheet.addRow([2, 'Bob', 'bob@example.com' ]);

    // Save the file
    await workbook1.xlsx.writeFile('./tests/data/create_Sheet.xlsx');
    console.log('Excel file created successfully!');
})