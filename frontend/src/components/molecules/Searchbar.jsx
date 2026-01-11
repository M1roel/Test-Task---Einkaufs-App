import Input from '../atoms/Input';
import Button from '../atoms/Button.jsx';
import './Searchbar.scss';
import { Children } from 'react';

export default function Searchbar({ placeholder = 'Search...', label = 'Go', onSearch }) {

    const handleSearch = (event) => {
        event.preventDefault();
        const query = event.target.elements.searchInput.value;
        if (onSearch) {
            onSearch(query);
        }
    };

    return (
        <form className="searchbar" onSubmit={handleSearch}>
            <Input type="text" name="searchInput" placeholder={placeholder} variant="search-input" />
            <Button type="submit" label={label} variant="primary-btn" />
        </form>
    );
}   