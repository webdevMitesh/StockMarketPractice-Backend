import axios from "axios";

export const fetchStockQuote = async (symbol) => {
    try {
        const apikey = process.env.FINNHUB_API_KEY;

        const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apikey}`;

        const response = await axios.get(url);

        return {
            symbol,
            currentPrice: response.data.c,
            change: response.data.d,
            percentChange: response.data.dp,
            high: response.data.h,
            low: response.data.l,
            open: response.data.o,
            previousClose: response.data.pc
        };
    } catch (error) {
        throw new Error("Failed to fetch stock data");
    }
}