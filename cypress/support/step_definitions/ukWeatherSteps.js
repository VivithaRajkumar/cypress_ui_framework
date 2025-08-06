import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const baseUrl = 'https://www.metoffice.gov.uk/';



Given('the user navigates to the application', () => {
  cy.visit(baseUrl);
  //Accept cookie banner if visible
 cy.get('#ccc-recommended-settings > span', { timeout: 1000 })
    .then(($btn) => {
      if ($btn.length) {
        cy.wrap($btn).click({ force: true });
      }
    });
});


When('the user enters {string} in the search field', (city) => {
  cy.get('#location-search-input').type(city);
});

When('selects {string} from the suggestions', (suggestion) => {
  cy.contains(suggestion).click();
});

// Then('the UI should display Today', () => {
//   // Use something visible and static
//  await expect(page.locator('header')).toBeVisible();
// });


 
