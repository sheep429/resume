const button = document.getElementById("showMore");
const moreInfo = document.getElementById("moreInfo");

button.addEventListener("click", function () {
    if (moreInfo.style.display === "none" || moreInfo.style.display === "") {
        moreInfo.style.display = "block";
        button.textContent = "收起内容";
    } else {
        moreInfo.style.display = "none";
        button.textContent = "显示更多";
    }
});
