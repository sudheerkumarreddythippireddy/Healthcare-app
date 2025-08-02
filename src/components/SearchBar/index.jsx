import { FaSearch } from "react-icons/fa";

const SearchBar = ({searchQuery,setSearchQuery}) => {
    return (
        <div className="container p-2 mt-2">
            <div className="row align-items-center">
                <div className="col-12 col-md-8 mb-2 mb-md-0">
                    <h3>Book Appointment</h3>
                </div>
                <div className="col-12 col-md-4">
                    <div className="d-flex flex-row align-items-center">
                        <input value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="form-control" type="text" placeholder="Search doctor" />
                        <FaSearch size={30} className="ms-2" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
