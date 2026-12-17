
window.onload = function() {
    document.querySelectorAll(".marquee-10").forEach(element => {
        let node = element.lastElementChild;
        for (let index = 0; index < 9; index++) {
            const clone = node.cloneNode(true)
            node.after(clone);
            node = clone;
        }
        element.style.animation = "none";
        setTimeout(function() {
            element.style.animation = "";
        }, 0);
    });

    document.querySelectorAll(".marquee-3").forEach(element => {
        let node = element.lastElementChild;
        const clone = node.cloneNode(true);
        node.after(clone);
        clone.after(node.cloneNode(true));
        element.style.animation = "none";
        setTimeout(function() {
            element.style.animation = "";
        }, 0);
    });
};
