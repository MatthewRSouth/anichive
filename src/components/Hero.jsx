import '../styles/hero.css';
import { useFetch } from '../hooks/useFetch';
import { topAnimeUrl } from '../api/jikan';
import { convertRating } from '../utils/format';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';
import { normalizeAnimeDetails } from '../utils/apiNormalizer';

export default function Hero({ onOpenModal }) {
    const { data, loading, error } = useFetch(topAnimeUrl(1));
    const raw = data?.data?.[0];
    const bestAnime = raw ? normalizeAnimeDetails(raw) : null;

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error.message} />;
    if (!bestAnime) return null;

    return (
        <div className="hero-container">
            <div className="hero-poster">
                <img
                    src={bestAnime?.imageUrl}
                    alt={`${bestAnime?.title}'s poster`}
                    className="hero-poster-img"
                />
            </div>
            <div className="hero-info-container">
                <div className="anime-info">
                    <h1 className="anime-title">{bestAnime?.titleEnglish}</h1>
                    <p className="anime-jpn-title">
                        {bestAnime?.titleJapanese}
                    </p>
                    <p className="anime-synposis">{bestAnime?.synopsis}</p>
                </div>
                <hr />
                <div className="anime-ratings">
                    <p className="label">SCORE</p>
                    {convertRating(bestAnime?.score)}
                    <span>/10</span>
                    <p className="label">RANK</p>#{bestAnime?.rank}
                    <p className="label">YEAR</p>
                    <p>{bestAnime?.year}</p>
                    <p className="label">EPS</p>
                    <p>{bestAnime?.episodes}</p>
                </div>
                <hr />
                <div className="pills-container">
                    {bestAnime.studios.map((s) => (
                        <span key={s.mal_id ?? s.name} className="hero-pill">
                            {s.name}
                        </span>
                    ))}
                </div>

                <button
                    className=" bg-black text-white rounded-lg p-4 max-w-30"
                    onClick={() => onOpenModal(bestAnime.id)}
                >
                    Open Dossier
                </button>
            </div>
        </div>
    );
}
