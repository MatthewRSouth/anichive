import Logo from './Logo';
import SearchBar from './SearchBar';

import '../styles/navbar.css';

export default function Navigation({
    onQueryChange,
    query,
    onViewChange,
    view,
}) {
    return (
        <nav className="navbar">
            <Logo></Logo>
            <SearchBar onQueryChange={onQueryChange} query={query}></SearchBar>
            <div className="button-container">
                <button
                    className={`${view === 'discover' ? 'active' : ''} rounded-lg p-4 max-w-30 hover:bg-amber-600 cursor-pointer`}
                    onClick={() => onViewChange('discover')}
                >
                    Discover
                </button>
                <button
                    className={` ${view === 'browse' ? 'active' : ''} rounded-lg p-4 max-w-30 cursor-pointer hover:bg-amber-600`}
                    onClick={() => onViewChange('browse')}
                >
                    Browse
                </button>
            </div>
        </nav>
    );
}
