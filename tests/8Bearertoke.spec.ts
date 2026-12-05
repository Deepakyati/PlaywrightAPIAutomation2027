import {test, expect, request} from '@playwright/test';

const APIBaseurl = 'https://api.github.com'
const UIBaseurl = 'https://github.com/Deepakyati?tab=repositories'
const Reponame = 'UIplusAPI'



test.describe('UI with API', ()=>{

    test('create Repo test', async({request})=>{

        const githubToken = process.env.GITHUB_TOKEN;
        if (!githubToken) {
            throw new Error('GITHUB_TOKEN is required to run this test');
        }

        await request.post(`${APIBaseurl}/user/repos`,{
            headers:{
                "Accept": 'application/vnd.github+json',
                "Authorization": `Bearer ${githubToken}`,
                "X-GitHub-Api-Version": '2026-03-10'
            },
            data:{
                "name":`${Reponame}`,
                "description":"This is your first repo!",

            }
        })
    })

    test('UI test', async({page})=>{

        await page.goto(`${UIBaseurl}`);
        await page.screenshot({path: 'uiapi.png'});

        const reponame = await page.locator('.wb-break-all a').first().textContent();
        expect(reponame?.trim()).toBe(reponame);

    })
})