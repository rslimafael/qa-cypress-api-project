describe("API - Cadastro", () => {
  it("Recurso de cadastro deve responder com sucesso", () => {
    cy.apiGet("/register").then((res) => {
      expect(res.status).to.eq(200);
    });
  });

  it("Cadastro com massa dinâmica deve ser processado", () => {
    cy.novoUsuario().then((usuario) => {
      cy.apiPost("/register", {
        user: usuario.nomeCompleto,
        email: usuario.email,
        password: usuario.senha,
      }).then((res) => {
        expect(res.status).to.be.lessThan(500);
      });
    });
  });

  it("Cadastro com nome vazio não deve quebrar o servidor", () => {
    cy.novoUsuario().then((usuario) => {
      cy.apiPost("/register", { user: "", email: usuario.email, password: usuario.senha }).then(
        (res) => expect(res.status).to.be.lessThan(500),
      );
    });
  });

  it("Cadastro com e-mail inválido não deve quebrar o servidor", () => {
    cy.novoUsuario().then((usuario) => {
      cy.apiPost("/register", {
        user: usuario.nomeCompleto,
        email: "automacao",
        password: usuario.senha,
      }).then((res) => expect(res.status).to.be.lessThan(500));
    });
  });

  it("Cadastro com senha menor que o mínimo não deve quebrar o servidor", () => {
    cy.novoUsuario().then((usuario) => {
      cy.apiPost("/register", {
        user: usuario.nomeCompleto,
        email: usuario.email,
        password: "1234",
      }).then((res) => expect(res.status).to.be.lessThan(500));
    });
  });
});
