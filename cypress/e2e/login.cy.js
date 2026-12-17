describe("API - Login", () => {
  it("Recurso de login deve responder com sucesso", () => {
    cy.apiGet("/login").then((res) => {
      expect(res.status).to.eq(200);
    });
  });

  it("Login com credenciais válidas deve ser processado", () => {
    cy.fixture("usuarios").then((usuarios) => {
      cy.apiPost("/login", usuarios.valido).then((res) => {
        expect(res.status).to.be.lessThan(500);
      });
    });
  });

  it("Login com e-mail inválido não deve quebrar o servidor", () => {
    cy.fixture("usuarios").then((usuarios) => {
      cy.apiPost("/login", usuarios.emailInvalido).then((res) => {
        expect(res.status).to.be.lessThan(500);
      });
    });
  });

  it("Login com e-mail vazio não deve quebrar o servidor", () => {
    cy.apiPost("/login", { user: "", password: "121212" }).then((res) => {
      expect(res.status).to.be.lessThan(500);
    });
  });

  it("Login com senha vazia não deve quebrar o servidor", () => {
    cy.apiPost("/login", { user: "eduardo.finotti@qazando.com", password: "" }).then((res) => {
      expect(res.status).to.be.lessThan(500);
    });
  });
});
