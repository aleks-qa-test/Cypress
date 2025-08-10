describe('Проверка авторизации', function () {

    it('Правильные логин и пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
       
        cy.get('#mail').type('german@dolnikov.ru'); //Ввёл правильный логин
        cy.get('#pass').type('iLoveqastudio1'); //Ввёл правильный пароль
        cy.get('#loginButton').click(); //Нажал войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю    
    })

    it('Проверка восстановления пароля', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
        
        cy.get('#forgotEmailButton').click(); //Нажал Забыли пароль

        cy.get('#mailForgot').type('german@dolnikov.ru'); //Ввел почту для восстановления
        cy.get('#restoreEmailButton').click(); //Нажал отправить код

        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Проверяю, на совп. текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю    
    })

    it('Правильный логин и неправильный пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
        
        cy.get('#mail').type('german@dolnikov.ru'); //Ввёл правильный логин
        cy.get('#pass').type('iLoveqastudio2'); //Ввёл неправильный пароль
        cy.get('#loginButton').click(); //Нажал войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю
    })

    it('Неправильный логин и правильный пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
        
        cy.get('#mail').type('germ@dolnikov.ru'); //Ввёл неправильный логин
        cy.get('#pass').type('iLoveqastudio1'); //Ввёл правильный пароль
        cy.get('#loginButton').click(); //Нажал войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю
    })

    it('Ввести логин без @', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
        
        cy.get('#mail').type('germandolnikov.ru'); //Ввёл логин без @
        cy.get('#pass').type('iLoveqastudio1'); //Ввёл правильный пароль
        cy.get('#loginButton').click(); //Нажал войти

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //Проверяю, что после авт. вижу текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю    
    })

    it('Ввести GerMan@Dolnikov.ru', function () {
        cy.visit('https://login.qa.studio/'); //Зашёл на сайт
       
        cy.get('#mail').type('GerMan@Dolnikov.ru'); //Ввёл логин GerMan@Dolnikov.ru
        cy.get('#pass').type('iLoveqastudio1'); //Ввёл правильный пароль
        cy.get('#loginButton').click(); //Нажал войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден пользователю    
    })

})
