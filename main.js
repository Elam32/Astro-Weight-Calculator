  // Write your JavaScript code here! 
    var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
    

        // 1. Populate the dropdown element with the data found in the planets array. 
              let select = document.getElementById("planets");
              planets.forEach(function(planet){
                   let option = document.createElement("option");
                  option.value = planet[0];
                 option.textContent = planet[0];
                 select.appendChild(option);
             });


    function calculateWeight(weight, planetName) { 
        // 2. Write the code to return the correct weight
        for (var i = 0; i < planets.length; i++) {
            if (planets[i][0] === planetName) {
                return weight * planets[i][1];
            }    
        }
        
    } 
    function handleClickEvent(e) {
        // 3. Declare a variable called userWeight and assign the value of the user's weight. 
            let userWeight = parseFloat(document.getElementById('user-weight').value);
            /* Extra code to handle when the input is NaN or empty */
                 if (isNaN(userWeight)) {
                 alert("Please enter a valid weight.");
                return;
                }
        // 4. Delcare a variable called planetName and assign the name of the selected planet from the drop down. 
            let planetName = document.getElementById('planets').value;
        // 5. Declare a variable called result and assign the value of the new calculated weight. 
            let result = calculateWeight(userWeight, planetName);
        // 6. Write code to display the message shown in the screenshot. 
            let output = "If you were on " + planetName + ", you would weigh " + result.toFixed(2) + "lbs!";
            document.getElementById('output').textContent = output;
    } 

        // 7. Set the #calculate-button element's onclick method to use the handleClickEvent function.
document.getElementById("calculate-button").onclick = handleClickEvent;
    //Necessary for changing themes based on planet selection
document.getElementById("planets").addEventListener("change", function() {
  document.body.className = this.value.toLowerCase() + "-theme";
});