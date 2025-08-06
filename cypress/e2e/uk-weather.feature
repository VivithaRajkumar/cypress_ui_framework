@HappyPath
Feature: UK Weather-Based Activity Ranking

  @TC001
  Scenario: User enters a valid UK city and views 7-day activity rankings
    Given the user navigates to the application
    When the user enters "London" in the search field
    And selects "London" from the suggestions
    
    
