const { test, describe, expect, beforeEach } = require('@playwright/test')


describe('Blog app', async () => {
  beforeEach(async ({ page , request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })

    await page.goto('http://localhost:5173')
  })
  test('Login form is shown', async ({ page }) => {

    const locator = page.getByText('Login')
    await expect(locator).toBeVisible()
    await page.getByRole('link', { name: 'Login' }).click()
    await expect(page.getByText('Log in to application')).toBeVisible()
    })
    
    describe('Login', () => {
        beforeEach(async ({ page }) => {
            await page.getByRole('link', { name: 'Login' }).click()
            await expect(page.getByText('Log in to application')).toBeVisible()
        })
        test('succeeds with correct credentials', async ({ page }) => {
            await page.getByLabel('username').fill('mluukkai')
            await page.getByLabel('password').fill('salainen')
            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await page.getByLabel('username').fill('mluukkai')
            await page.getByLabel('password').fill('wrong')
            await page.getByRole('button', { name: 'login' }).click()

            await expect(page.getByText('wrong credentials')).toBeVisible()
        })
        describe('When logged in', () => {
            beforeEach(async ({ page }) => {
                await page.getByLabel('username').fill('mluukkai')
                await page.getByLabel('password').fill('salainen')
                await page.getByRole('button', { name: 'login' }).click()

                await page.getByRole('link', { name: 'new blog' }).click()
                await page.getByPlaceholder('write title here').fill('Japanese for dummies')
                await page.getByPlaceholder('write author here').fill('Me')
                await page.getByPlaceholder('write url here').fill('404')
                await page.getByRole('button', { name: 'create' }).click()

                await expect(page.getByText('Japanese for dummies by Me')).toBeVisible()

                await page.getByRole('link', { name: 'new blog' }).click()
                await page.getByPlaceholder('write title here').fill('How to scare people')
                await page.getByPlaceholder('write author here').fill('Kogasa Tatara')
                await page.getByPlaceholder('write url here').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
                await page.getByRole('button', { name: 'create' }).click()

                await expect(page.getByText('How to scare people by Kogasa Tatara')).toBeVisible()

                await page.getByRole('link', { name: 'new blog' }).click()
                await page.getByPlaceholder('write title here').fill('FumoFumo')
                await page.getByPlaceholder('write author here').fill('Fumo')
                await page.getByPlaceholder('write url here').fill('Fumo')
                await page.getByRole('button', { name: 'create' }).click()

                await expect(page.getByText('FumoFumo by Fumo')).toBeVisible()

            })

            test('a new blog can be created', async ({ page }) => {
                await page.getByRole('link', { name: 'new blog' }).click()
                await page.getByPlaceholder('write title here').fill('How to steal')
                await page.getByPlaceholder('write author here').fill('Marisa')
                await page.getByPlaceholder('write url here').fill('XD')
                await page.getByRole('button', { name: 'create' }).click()

                await expect(page.getByText('How to steal by Marisa')).toBeVisible()
            })
            test('a blog can be liked', async ({ page }) => {
                await page.getByRole('link', { name: 'How to scare people by Kogasa Tatara' }).click()

                await page.getByRole('button', { name: 'like' }).click()

                await expect(page.getByText('1 likes')).toBeVisible()
            })
            test('a blog can be removed', async ({ page }) => {
                await page.getByRole('link', { name: 'FumoFumo by Fumo' }).click()

                page.on('dialog', async dialog => await dialog.accept())
                await page.getByRole('button', { name: 'remove' }).click()
                await expect(page.locator('body')).not.toContainText('Fumo')
            })
            test('only the creator sees the remove button', async ({ page, request }) => {
                
                await request.post('http://localhost:3003/api/users', {
                    data: {
                    name: 'Cirno',
                    username: 'baka',
                    password: 'kyuu'
                    }
                })

                await page.getByRole('button', { name: 'Logout' }).click()

                await page.getByRole('link', { name: 'Login' }).click()
                await page.getByLabel('username').fill('baka')
                await page.getByLabel('password').fill('kyuu')
                await page.getByRole('button', { name: 'login' }).click()

                await page.getByRole('link', { name: 'How to scare people by Kogasa Tatara' }).click()

                await expect( page.getByRole('button', { name: 'remove' }) ).toHaveCount(0)
            })
            /*
            test('blogs are ordered by likes', async ({ page, request }) => {
                const blogs = page.locator('.blog')

                const first = blogs.filter({ hasText: 'How to scare people' })
                await first.getByRole('button', { name: 'view' }).click()
                await first.getByRole('button', { name: 'like' }).click()

                await expect(first).toContainText('1 likes')

                await first.getByRole('button', { name: 'like' }).click()
                
                await expect(first).toContainText('2 likes')

                const second = blogs.filter({ hasText: 'FumoFumo' })
                await second.getByRole('button', { name: 'view' }).click()
                await second.getByRole('button', { name: 'like' }).click()

                await expect(second).toContainText('1 likes')

                const titles = await blogs.allTextContents()

                expect(titles[0]).toContain('How to scare people')
                expect(titles[1]).toContain('FumoFumo')
                expect(titles[2]).toContain('Japanese for dummies')
                
            })
                */
        })
    })
})