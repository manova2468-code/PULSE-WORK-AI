document.getElementById("welcomeMessage").innerHTML =
    "Welcome to System Status Checker!";

const displayMessage = (message) => {

    let banner = document.getElementById("statusBanner");

    banner.innerHTML = message;

    if (message === "System is Online") {
        banner.style.backgroundColor = "lightgreen";
    }
    else if (message === "System is Checking...") {
        banner.style.backgroundColor = "yellow";
    }
    else if (message === "System is Offline") {
        banner.style.backgroundColor = "lightcoral";
    }

};

const checkSystemStatus = () => {

    displayMessage("System is Checking...");

    const checkStatus = new Promise((resolve, reject) => {

        setTimeout(() => {

            let isOnline = true;

            if (isOnline) {
                resolve("System is Online");
            }
            else {
                reject("System is Offline");
            }

        }, 3000);

    });

    checkStatus.then((message) => {
        displayMessage(message);
    })
    .catch((error) => {
        displayMessage(error);
    });

};

document.getElementById("checkButton").addEventListener("click", checkSystemStatus);

checkSystemStatus();