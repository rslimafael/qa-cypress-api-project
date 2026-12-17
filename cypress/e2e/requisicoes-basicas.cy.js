describe("API - Requisições básicas", () => {
  it("Acessar a home", () => {
    cy.apiGet("/").its("status").should("eq", 200);
  });

  it("Validar headers da resposta", () => {
    cy.apiGet("/").then((res) => {
      expect(res.headers["content-type"]).to.include("text/html");
    });
  });

  it("Validar corpo da resposta", () => {
    cy.apiGet("/login").then((res) => {
      expect(res.body.length).to.be.greaterThan(0);
    });
  });

  it("Rota inexistente deve retornar erro de cliente", () => {
    cy.apiGet("/rota-que-nao-existe-" + Date.now()).then((res) => {
      expect(res.status).to.be.at.least(400);
    });
  });
});
