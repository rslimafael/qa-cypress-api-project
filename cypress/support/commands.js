import { faker } from "@faker-js/faker";

Cypress.Commands.add("apiGet", (path) =>
  cy.request({ method: "GET", url: path, failOnStatusCode: false }),
);

Cypress.Commands.add("apiPost", (path, body) =>
  cy.request({ method: "POST", url: path, body, failOnStatusCode: false }),
);

Cypress.Commands.add("novoUsuario", () => {
  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();

  return cy.wrap({
    nomeCompleto: `${nome} ${sobrenome}`,
    email: faker.internet.email({ firstName: nome, lastName: sobrenome, provider: "gmail.com" }),
    senha: faker.internet.password({ length: 8 }),
  });
});
