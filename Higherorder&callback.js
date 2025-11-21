// //Higher-order function and Callback function

function UserLogin(username, callback) {

    console.log("Logging in user:", username);

    callback();
}

function showDashboard() {
    console.log("Welcome to your dashboard!");
}

UserLogin("Yhaser", showDashboard);
