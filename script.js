document.addEventListener('DOMContentLoaded', function() {
    // Initialize TradingView widget
    new TradingView.widget({
        "autosize": true,
        "symbol": "FX:USDIDR",
        "interval": "H",
        "theme": "light",
        "style": "1",
        "locale": "id",
        "container_id": "tradingview_chart"
    });

    // Handle form submission
    const tradeForm = document.getElementById('tradeForm');
    if (tradeForm) {
        tradeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Terima kasih! Tim konsultan kami akan menghubungi Anda melalui WhatsApp untuk aktivasi robot.");
        });
    }
});
