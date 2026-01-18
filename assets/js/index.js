$("#add_user").submit(function(event) {
    event.preventDefault(); // prevent default form submission
    console.log("Add user form submitted");

    // Serialize form data into an object
    var unindexed_array = $(this).serializeArray();
    var data = {};

    $.map(unindexed_array, function(n, i){
        data[n['name']] = n['value'];
    });

    console.log("Data to send:", data);

    // Make AJAX POST request
    var request = {
        url: `http://localhost:3000/api/users`,
        method: "POST",
        data: data
    };

    $.ajax(request)
        .done(function(response){
            console.log("Success response:", response);
            alert("Data Inserted Successfully");
            window.location.href = "/";
        })
        .fail(function(err){
            console.error("Error:", err);
            alert("Error adding user: " + (err.responseJSON?.message || err.statusText || "Unknown error"));
        });
});


// Update user form
$("#update_user").submit(function(event) {
    event.preventDefault(); // prevent default form submission

    // Serialize form data into an object
    var unindexed_array = $(this).serializeArray();
    var data = {};

    $.map(unindexed_array, function(n, i){
        data[n['name']] = n['value'];
    });

    console.log(data);

    // Make AJAX PUT request
    var request = {
        url: `http://localhost:3000/api/users/${data.id}`, // use backticks
        method: "PUT",
        data: data
    };

    $.ajax(request).done(function(response){
        alert("Data Updated Successfully");
        // optionally redirect
        window.location.href = "/";
    });
});
