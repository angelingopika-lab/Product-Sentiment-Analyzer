
async function analyzeReview() {

    const review = document.getElementById("review").value;

    if (review.trim() === "") {
        alert("Please enter a product review!");
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                review: review
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error || "Analysis failed");
            return;
        }

        document.getElementById("sentiment").innerText =
            "Sentiment: " + data.sentiment;

        document.getElementById("polarity").innerText =
            "Polarity Score: " + data.polarity;

        document.getElementById("message").innerText =
            "Review Analysis Completed Successfully!";

    } catch (error) {
        alert("Backend connection failed. Please check Flask server.");
        console.error(error);
    }
}
