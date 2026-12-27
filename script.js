console.log("RED INFERNO 🔥 Started Successfully");
console.log("RED INFERNO PORTFOLIO STARTED 🔥");
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(
                "http://localhost:8080/PortfolioBackend/contact",
                {
                    method: "POST",
                  body: new URLSearchParams(formData)
                }
            );

            const result = await response.text();

            if (response.ok) {
                alert("Message submitted successfully!");
                contactForm.reset();
            } else {
                alert("Submission failed: " + result);
            }

        } catch (error) {
            alert("Backend connection failed! Please try again.");
            console.error(error);
        }
    });
}
