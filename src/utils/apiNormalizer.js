// animeCard needs mal_id or id, score, image, title, type, year, episodes,
export function normalizeAnimeCard(raw) {
    return {
        id: raw.mal_id || raw.id,
        title: raw.title,
        imageUrl: raw.images.jpg.image_url,
        type: raw.type,
        year: raw.year,
        episodes: raw.episodes || null,
        score: raw.score,
    };
}
//Studios is mapped over in the cards/details areas.
export function normalizeAnimeDetails(raw) {
    return {
        ...normalizeAnimeCard(raw),
        titleEnglish: raw.title_english,
        titleJapanese: raw.title_japanese,
        synopsis: raw.synopsis,
        rank: raw.rank,
        popularity: raw.popularity,
        members: raw.members,
        studios: raw.studios,
    };
}
