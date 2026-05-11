import { fetchStockQuote } from "../services/stockService.js";

export const getStockQuote = async (req, res) => {
    try {
        const { symbol } = req.params;

        const data = await fetchStockQuote(symbol);

        res.status(200).json({
            success: true,
            data
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};