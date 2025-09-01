import { useState } from "react";
import { AppContext } from "./AppContext";
import { jobsData } from "../assets/assets";
import { useEffect } from "react";

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [searchFilter, setSearchFilter] = useState({
    title: '',
    location: '',

  })

  const [isSearched, setIsSearched] = useState(false);

  const [jobs, setjobs] = useState([]);

  const [showRecuriterLogin, setShowRecruiterLogin] = useState(false);

  // Function to jetch jobs
  const fetchJobs = async () => {
    setjobs(jobsData);
  }


  useEffect(() => {
    fetchJobs();
  }, []);

  const value = {
    setSearchFilter
    , searchFilter,
    isSearched,
    jobs, setjobs,
    setIsSearched,
    user, setUser
    , showRecuriterLogin, setShowRecruiterLogin
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
