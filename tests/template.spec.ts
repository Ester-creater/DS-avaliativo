import { test, expect } from '@playwright/test';

const MEU_RM   = '242172'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui

  await page.getByLabel("Número de Matrícula").fill("242172");
  await page.getByLabel("Nome Completo").fill("heloisa");
  await page.getByLabel("URL do Repositório").fill("https://github.com/Ester-creater/DS-avaliativo");
  await page.getByRole("button", { name: "Iniciar Prova" }).click();
  await page.getByRole("button", { name: "Porque o Vitest não suporta funções assíncronas" }).click();
  //await page.getByLabel("Porque o Vitest não suporta funções assíncronas").
  //   await page.getByRole('link', { name: 'Get started' }).click();



  //getbyrole pra todas
  //preencher é .fill
  // clicar .click
  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});