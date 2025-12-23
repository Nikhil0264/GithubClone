import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar.jsx";

const Dashboard = () => {
    const [repositories,setRepositories] = useState([]);
    const [suggestedRepositories,setSuggestedRepositories] = useState([]);
    const [searchQuery,setSearchQuery] = useState("");
    const [searchResults,setSearchResults] = useState([]);

    useEffect(()=>{
        const userId = localStorage.getItem("userId");
        const fetchRepositories = async()=>{
            try{
                const response = await fetch(`http://localhost:3000/repo/user/${userId}`);
                const data = await response.json();
                setRepositories(data.repositories);
            }catch(error){
                console.error("Error while Fetching Repositories ",error);
            }
        };


        const fetchSuggestedRepositories = async()=>{
            try{
                const response = await fetch(`http://localhost:3000/repo/all`);
                const data = await response.json();
                setSuggestedRepositories(data);
            }catch(error){
                console.error("Error while Fetching Repositories ",error);
            }
        };
        fetchRepositories();
        fetchSuggestedRepositories();
    },[]);
    useEffect(()=>{
        if(searchQuery == ""){
            setSearchResults(repositories);
        }else{
            const filteredRepo = repositories.filter((repo)=> repo.name.toLowerCase().includes(searchQuery.toLowerCase())
           );
           setSearchResults(filteredRepo);
        }
    },[searchQuery,repositories]);
 return (
    <>
    <Navbar/>
    <section id="dashboard">
        <aside>
            <h3>Suggested Repositries</h3>
            {suggestedRepositories.map((repo)=>{
                return (
                    <div key={repo._id} >
                        <h4>{repo.name}</h4>
                        <h4>{repo.description}</h4>
                    </div>
                )
            })}
        </aside>
        <main>
            <h2>your Repositries</h2>
            <div id='search'>
                <input type='text' value={searchQuery} placeholder="Search...."
                onChange={(e) => setSearchQuery(e.target.value)}/>
            </div>
            {searchResults.map((repo)=>{
                return (
                    <div key={repo._id} >
                        <h4>{repo.name}</h4>
                        <h4>{repo.description}</h4>
                    </div>
                )
            })}
        </main>
        <aside>
            <h3>Upcoming Events</h3>
           <ul>
             <li>Tech Conference – Dec 15</li>
             <li>Developer Meetup – Dec 25</li>
             <li>React Summit – Jan 5</li>
          </ul>
        </aside>
    </section>
    </>
  )
};

export default Dashboard;



