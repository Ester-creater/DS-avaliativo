import { test, expect } from '@playwright/test';

const MEU_RM = '242172'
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


  await page.getByRole("radio", { name: "Porque o Vitest não suporta funções assíncronas" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "A porcentagem do código de produção executada pela suite de testes" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Os serviços podem ser implantados, escalados e desenvolvidos de forma independente" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Testes unitários" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Testa um único trecho de lógica de forma isolada, sem dependências externas" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Porque são os mais caros de escrever, executar e manter" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Incluir na lista de dependências um valor que é reatribuído dentro do próprio efeito" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Don't Repeat Yourself — evite duplicar conhecimento ou lógica" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Se a função está corretamente exportada do seu módulo" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Teste end-to-end" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Um conjunto de casos de teste agrupados em torno de uma funcionalidade ou preocupação" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Os testes devem ser simples e legíveis — evite complexidade desnecessária" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Executar um efeito colateral (ex: buscar dados, configurar uma inscrição) após a renderização" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Uma função que valida os dados de entrada, salva no banco de dados e envia um e-mail" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Uma versão memoizada do estado que só atualiza quando as dependências mudam" }).click();
  await page.getByRole("button", { name: "Próxima" }).click();

  await page.getByRole("radio", { name: "Executa uma função de configuração antes de cada caso de teste individualmente" }).click();
  await page.getByRole("button", { name: "Enviar" }).click();

  await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();

  //   await page.getByRole('link', { name: 'Get started' }).click();


  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});