document.addEventListener('DOMContentLoaded', function() {
    var countryDropdown = document.getElementById('country');
    var stateDropdown = document.getElementById('state');

    // Listen for a change in the country dropdown
    countryDropdown.addEventListener('change', function() {
        var country = countryDropdown.value; // Get the selected country
        stateDropdown.innerHTML = ''; // Clear the state dropdown

        if (country) {
            // Create an XMLHttpRequest object
            var xhr = new XMLHttpRequest();
            xhr.open('GET', 'states.json', true); // Send a GET request to the JSON file

            xhr.onload = function() {
                if (xhr.status === 200) {
                    var data = JSON.parse(xhr.responseText); // Parse the JSON response
                    var states = data[country]; // Get states for the selected country

                    // If there are states, populate the state dropdown
                    if (states) {
                        var defaultOption = document.createElement('option');
                        defaultOption.value = '';
                        defaultOption.textContent = 'Select State';
                        stateDropdown.appendChild(defaultOption); // Add default "Select State" option

                        // Loop through the states and add them to the dropdown
                        states.forEach(function(state) {
                            var option = document.createElement('option');
                            option.value = state;
                            option.textContent = state;
                            stateDropdown.appendChild(option);
                        });
                    }
                } else {
                    console.error('Error loading states data');
                }
            };

            // Handle network errors
            xhr.onerror = function() {
                console.error('Request failed');
            };

            // Send the request
            xhr.send();
        } else {
            // If no country is selected, add default "Select State" option
            var defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'Select State';
            stateDropdown.appendChild(defaultOption);
        }
    });
});
