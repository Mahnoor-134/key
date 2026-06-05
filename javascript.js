document.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
    const keyName = event.key.toUpperCase(); // A, B, C
    const key = document.getElementById("key-" + keyName);

    if (key) {
        key.classList.add("active");
    }
    else {
        console.log("Key not found: " + event.key);
    }
});

document.addEventListener("keyup", function(event) {
    const keyName = event.key.toUpperCase();
    const key = document.getElementById("key-" + keyName);  
    if (key) {
        key.classList.remove("active");
    }
});