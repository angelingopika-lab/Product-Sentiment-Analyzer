
let total = 0;
let positive = 0;
let negative = 0;
let neutral = 0;
let historyNumber = 0;

// Store review details
let reviewHistory = [];

// Create Chart
const ctx = document.getElementById("sentimentChart");

const sentimentChart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: ["Positive", "Negative", "Neutral"],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ["#28a745", "#dc3545", "#ffc107"],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            },
            title: {
                display: true,
                text: "Customer Review Sentiment"
            }
        }
    }
});

// Analyze Review
async function analyzeReview() {

    const productName =
        document.getElementById("productName").value.trim();

    const reviewInput = document.getElementById("review");
    const review = reviewInput.value.trim();

    if (productName === "") {
        alert("Please enter a product name!");
        return;
    }

    if (review === "") {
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

        // Display Result
        document.getElementById("sentiment").innerText =
            "Product: " + productName +
            " | Sentiment: " + data.sentiment;

        document.getElementById("polarity").innerText =
            "Polarity Score: " + data.polarity;

        document.getElementById("message").innerText =
            "Review Analysis Completed Successfully!";

        // Update Counters
        total++;

        if (data.sentiment === "Positive") {
            positive++;
        } else if (data.sentiment === "Negative") {
            negative++;
        } else {
            neutral++;
        }

        document.getElementById("totalCount").innerText = total;
        document.getElementById("positiveCount").innerText = positive;
        document.getElementById("negativeCount").innerText = negative;
        document.getElementById("neutralCount").innerText = neutral;

        // Update Chart
        sentimentChart.data.datasets[0].data = [
            positive,
            negative,
            neutral
        ];

        sentimentChart.update();

        // Save Review History
        historyNumber++;

        const reviewData = {
            sno: historyNumber,
            product: productName,
            review: review,
            sentiment: data.sentiment,
            polarity: data.polarity
        };

        reviewHistory.push(reviewData);

        // Display History
        const table = document.getElementById("historyTable");
        const row = document.createElement("tr");

        Object.values(reviewData).forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = String(value);
            row.appendChild(cell);
        });

        table.appendChild(row);

        // Clear Review Box
        reviewInput.value = "";

    } catch (error) {

        alert("Backend connection failed. Please check Flask server.");
        console.error(error);

    }
}

// Download CSV Report
function downloadCSV() {

    if (reviewHistory.length === 0) {
        alert("No review data available to download!");
        return;
    }

    const headers = [
        "S.No",
        "Product Name",
        "Customer Review",
        "Sentiment",
        "Polarity"
    ];

    const rows = reviewHistory.map(item => [
        item.sno,
        item.product,
        item.review,
        item.sentiment,
        item.polarity
    ]);

    const csvContent = [headers, ...rows]
        .map(row =>
            row.map(value =>
                '"' + String(value).replace(/"/g, '""') + '"'
            ).join(",")
        )
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Product_Sentiment_Report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}
