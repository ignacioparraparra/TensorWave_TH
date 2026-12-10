import "server-only";


export async function getStocks() {
    const response = await fetch(
        `${process.env.ALPHA_URL}function=SYMBOL_SEARCH&keywords=tesco&apikey=${process.env.ALPHA_API}`
    );

    return response.json();
}