import { test, expect } from '@playwright/test';

const MEU_RM   = '251167'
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

  await page.getByLabel("Número de Matrícula").fill("251167");
  await page.getByLabel("Nome Completo").fill("Dylan de Marins Silva");
  await page.getByLabel("URL do Repositório").fill("https://github.com/Dylan-Marinss/DS-AtividadeAvaliativa")

  await page.getByRole("button", { name: "Iniciar Prova"}).click()

  //clicar .click

  await page.getByRole('heading', {name: "Qual característica descreve melhor um teste unitário?"}).click()
  await page.getByRole("checkbox", { name: "Testa um único trecho de lógica de forma isolada, sem dependências externas Prova"}).check()
  await page.getByRole("button", {name: "Próxima"}).click();




  

  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  //await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});