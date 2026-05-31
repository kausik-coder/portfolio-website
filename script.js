// ===============================
// Typing Animation
// ===============================

const text =
"Data Science Enthusiast | Python Developer | ECE Student";

const typingElement = document.getElementById("typing");

if (typingElement) {

    let i = 0;

    typingElement.innerHTML = "";

    function typeWriter() {

        if (i < text.length) {

            typingElement.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter, 60);

        }

    }

    window.addEventListener("load", typeWriter);

}

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}