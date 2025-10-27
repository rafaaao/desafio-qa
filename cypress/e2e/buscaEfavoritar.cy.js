describe('Fluxo: Navegação e Busca de Repositórios', () => {

    const BASE_URL = 'https://localhost:44329'; 
    const TERMO_BUSCA = 'sal'; // String de exemplo para digitar

    beforeEach(() => {
        cy.visit(BASE_URL); 
    });

    it('Deve navegar para a tela de busca e digitar um termo no campo Nome do Repositório', () => {
        
        // Navegação
        cy.log('1. Clicando no menu "Veja Outros Repositórios"');
        cy.contains('Veja Outros Repositórios').click(); //

        // Validação da navegação
        cy.url().should('include', '/GetRepositorie'); 
        
        // Digitar no campo de busca
        cy.log('2. Digitanto o termo de busca no campo');
        
        //  Usa o ID do elemento inspecionado
        cy.get('#Result_Name').type(TERMO_BUSCA); 

        // Validação da digitação 
        cy.get('#Result_Name').should('have.value', TERMO_BUSCA);

        // Clicar no botão de pesquisa
        cy.log('3. Clicando no botão de busca');

        // Aumentando a precisão do seletor.
        cy.get('button[type="submit"]').click();
        
        //  Clicar no primeiro "Detalhe"
        cy.log('4. Clicando no primeiro link "Detalhe" do primeiro repositório da busca' );
        
        // Encontra todos os elementos com o texto 'Detalhe' e clica no primeiro.
        cy.contains('Detalhe').first().click(); 

        // Favoritar o repositório e validar 
        cy.log('4. Favoritando o repositório'); 

        //  Clica no botão "Marcar Como Favorito"
        cy.contains('Marcar Como Favorito').click(); 

        // vou deixar um código abaixo em comentário, que seria para validar um botão de desafavoritar, que no meu PDF eu já incluí que ele não existe,
        // cy.contains('Desfavoritar').should('be.visible'); 

        // Validação final na tela de Favoritos
        cy.log('5. Validando na aba Favoritos'); 
        
        cy.contains('Favoritos').click(); // Clica no menu Favoritos
        
        // Verifica se o repositório buscado (Ex:'sal') aparece na lista
        cy.contains(TERMO_BUSCA).should('be.visible');
    });
});