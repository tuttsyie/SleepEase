// SleepEase JavaScript
console.log("SleepEase is running!");
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js")
            .then(function () {
                console.log("SleepEase PWA is ready!");
            })
            .catch(function (error) {
                console.log("Service Worker error:", error);
            });
    });
}