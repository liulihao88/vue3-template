import { expect, test } from '@playwright/test'

test('切割面板的两种布局都可以从侧栏切换到时间轴', async ({ page }) => {
  await page.goto('/#/login')
  await page.getByPlaceholder('账号').fill('admin')
  await page.getByPlaceholder('密码').fill('admin123')
  await page.getByRole('button', { name: '登录' }).click()
  await page.waitForURL('**/#/compsCollection')

  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (
      /inside <Transition> renders non-element root node|Failed to resolve component: s-basic-layout/.test(
        message.text(),
      )
    ) {
      errors.push(message.text().split('\n')[0])
    }
  })

  const menu = page.getByRole('menubar').filter({ hasText: '常用组件' }).first()
  await menu.getByText('常用组件', { exact: true }).first().click()
  for (const layout of ['左右', '左右下']) {
    await menu.getByText('切割面板', { exact: true }).click()
    await expect(page.getByText('显示源文件视图', { exact: true })).toBeVisible()
    if (layout === '左右下') await page.getByRole('button', { name: '左右', exact: true }).click()
    const toggle = page.getByRole('button', { name: layout, exact: true })
    await expect(toggle).toBeVisible()
    await menu.getByText('时间轴', { exact: true }).click()
    await expect(page).toHaveURL(/#\/components\/timeline$/)
    await expect(page.getByText('支持圆点发光', { exact: true })).toBeVisible()
    await expect(page.locator('.el-timeline-item')).toHaveCount(12)
    await expect(toggle).toHaveCount(0)
    await expect(page.getByText('支持圆点发光', { exact: true })).toBeInViewport()
  }
  expect(errors).toEqual([])
})
