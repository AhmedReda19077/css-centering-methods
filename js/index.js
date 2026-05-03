const box = document.querySelector(".box");
const buttons = document.querySelectorAll(".btn");

const methods = ["flex", "grid", "absolute-margin", "absolute-transform"];

// box.classList.add("flex");

buttons.forEach((btn) => {
    btn.addEventListener("click", function () {

        buttons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        // 👇 شغل animation الأول
        box.classList.add("animate");

        setTimeout(() => {
            // شيل كل الطرق
            box.classList.remove(...methods);

            // ضيف الجديدة
            const method = this.getAttribute("data-method");
            box.classList.add(method);

            // رجّع الشكل الطبيعي
            box.classList.remove("animate");

        }, 300); 
    });
});