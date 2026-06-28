import { test, expect } from '../fixtures/auth';
import { Leave } from '../pages/Leave';
import testData from '../data/leaveTestData.json';



 test.describe("Scheduled leave",() => {
    
    for (let dataSet of testData){
        test(`user can search and view scheduled leave from ${dataSet.from} to ${dataSet.to}`, async ({ page }) => {
            const leavePage: Leave = new Leave(page)
            
            await leavePage.goto();
            await leavePage.viewScheduledLeaveInInterval(dataSet.from, dataSet.to);
            await leavePage.verifyCorrectResponse();
        });
    }
});