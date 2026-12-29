Feature: My Bookings Functionality

  Scenario: Book event and verify bookings present in the My Bookings page
    Given Log into the application
    Then Verify URL includes eventhub
    Then Verify Browse Events → is visible
    When Click Browse Events
    Then Verify URL contains events
    Then Events present in the page should be greater than 1
    When I click Book Now for the first event with title "Hollywood Monsoon Night — Los Angeles" and price greater than 500
    Then Verify URL contains events that followed by numeric number
    Then Verify event title "Hollywood Monsoon Night — Los Angeles"
    When Set "2" tickets
    When Fill details with FullName "SubburayanVelusamy",Email "Boopalan@gmail.com",MobileNumber "8072129977"
    When Click Confirm Booking
    Then Verify URL contains bookings
    Then Verify My Bookings text is present in the page
    When Capture and compare first booking details with already stored booking details
