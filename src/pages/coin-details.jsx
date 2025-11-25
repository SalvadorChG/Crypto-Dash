import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";
const API_URL = import.meta.env.VITE_COIN_API_URL;


const CoinDetailsPage = () => {
    const {coinId} = useParams();
    const [coin, setCoin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        const fetchCoin = async () => {
            try {
                const url = `${API_URL}/${coinId}`;
                console.log('Fetching:', url);
                const res = await fetch(url, {
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                if(!res.ok) {
                    if(res.status === 429) {
                        throw new Error('Rate limit exceeded. Please wait a moment.');
                    }
                    throw new Error(`Failed to fetch data: ${res.status}`);
                }
                const data = await res.json();
                setCoin(data);
            } catch (err) {
                setError(err.message);
                console.error('API Error:', err);
            } finally {
                setLoading(false);
            }
        };
        if(coinId) fetchCoin();
    }, [coinId]);
    
    return (
    <div className= 'coin-details-container'> 
    <Link to ='/'>Back To Home</Link>
    <h1 className="coin-details-title">
        {coin ? `${coin.name} (${coin.symbol?.toUpperCase()})` : 'Coin Details'}
    </h1>

    {loading && <Spinner/>}
    {error && <div className="error">{error} </div>}

    {!loading && !error &&(
        <>
        <img src={coin.image.large} alt={coin.name} 
        className="coin-details-image"
        />
        <p>{coin.description.en.split('. ')[0]+'.'}</p>

        <div className="coin-details-info">
            <h3>Rank: #{coin.market_cap_rank}</h3>
            <h3>Current Price: ${coin.market_data.current_price.usd.toLocaleString()}</h3>
            <h4>Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}</h4>
            <h4>24h High: ${coin.market_data.high_24h.usd.toLocaleString()}</h4>
            <h4>24h Low: ${coin.market_data.low_24h.usd.toLocaleString()}</h4>
            <h4>24h Price Change: {coin.market_data.price_change_percentage_24h.toFixed(2)}%</h4>
            <h4>Circulating Supply: {' '}{coin.market_data.circulating_supply.toLocaleString()} </h4>
            <h4>Total Supply: {' '}{coin.market_data.total_supply?.toLocaleString() || 'N/A'}</h4>
            <h4>All Time High: ${coin.market_data.ath.usd.toLocaleString()}</h4>
            <h4>All Time High Date: {new Date(coin.market_data.ath_date.usd).toLocaleDateString()}</h4>
            <h4>All Time Low: ${coin.market_data.atl.usd.toLocaleString()}</h4>
            <h4>All Time Low Date: {new Date(coin.market_data.atl_date.usd).toLocaleDateString()}</h4>
            <h4>Last Updated: {new Date(coin.last_updated).toLocaleDateString()}</h4>
        </div>

        <CoinChart coinId={coin.id}/>

        <div className="coin-details-links">
            {coin.links.homepage && coin.links.homepage.length > 0 && (
                <p>
                    <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer">
                        Official Website
                    </a>
                </p>
            )}
            {coin.links.blockchain_site && coin.links.blockchain_site.length > 0 && (
                <p>
                    <a href={coin.links.blockchain_site[0]} target="_blank" rel="noopener noreferrer">
                        Blockchain Site
                    </a>
                </p>
            )}
        </div>

        {coin.categories.length > 0 && (
            <p>Categories: {coin.categories.join(', ')}</p>
        )}

        </>
    )}

    {!loading && !error && coin && <p>No Data Found!</p>}
    </div>
    );
};

 
export default CoinDetailsPage;