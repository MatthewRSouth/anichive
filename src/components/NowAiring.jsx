import { useFetch } from '../hooks/useFetch';
import { useInView } from '../hooks/useInView';
import { currentSeasonUrl } from '../api/jikan';
import AnimeCard from './AnimeCard';
export default function NowAiring({ onOpenModal }) {
    const [ref, inView] = useInView({ rootMargin: '200px' });
    const { data, loading, error } = useFetch(
        inView ? currentSeasonUrl() : null,
        {
            debounce: 800,
        },
    );
    const airingResults = data?.data.slice(0, 18) ?? [];

    return (
        <div ref={ref}>
            <div>
                <h1>Now Airing</h1>
            </div>

            <div className="anime-list-container">
                {airingResults.map((anime) => (
                    <div className="anime-item">
                        <AnimeCard
                            anime={anime}
                            key={anime.mal_id}
                            onOpenModal={onOpenModal}
                        ></AnimeCard>
                    </div>
                ))}
            </div>
        </div>
    );
}
