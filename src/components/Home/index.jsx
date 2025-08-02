import {useState} from 'react'
import DoctorCard from "../DoctorCard"
import SearchBar from "../SearchBar"
const Home=()=>{
    const [searchQuery,setSearchQuery]=useState("");
    return(
        <>
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
            <DoctorCard searchQuery={searchQuery}/>
        </>
    )
}
export default Home