import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard"; // ✅ Added import
import kconvert from "k-convert";
import moment from "moment";
import Fileooter from "../components/Footer"; // ✅ Added import
import 'quill/dist/quill.snow.css';


const Apply = () => {
  const { id } = useParams();
  const { jobs } = useContext(AppContext);

  const [Jobdata, setJobData] = useState(null);

  const fetchJob = () => {
    const data = jobs.filter((job) => job._id === id);
    if (data.length !== 0) {
      setJobData(data[0]);
      console.log(data[0]);
    }
  };

  useEffect(() => {
    if (jobs.length > 0) {
      fetchJob();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobs, id]);

  return Jobdata ? (
    <>
      <Navbar />

      <div className="min-h-screen flex flex-col py-10 container 2xl:px-20 mx-auto">
        <div className="bg-white text-black rounded-lg w-full">
          {/* Job Header Section */}
          <div className="flex flex-center md:justify-between flex-wrap gap-8 px-14 py-20 mb-6 bg-sky-50 border border-sky-400 rounded-xl">
            <div className="flex flex-col md:flex-row items-center">
              <img
                className="h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border"
                src={Jobdata?.companyId?.image}
                alt=""
              />
              <div className="text-center md:text-left text-neutral-700">
                <h1 className="text-2xl sm:text-4xl font-medium">
                  {Jobdata.title}
                </h1>
                <div className="flex flex-row flex-wrap max-md:justify-center items-center gap-y-2 gap-6 mt-2 text-gray-600">
                  <span className="flex items-center gap-2">
                    <img src={assets.suitcase_icon} alt="" />
                    {Jobdata?.companyId?.name}
                  </span>
                  <span className="flex items-center gap-2">
                    <img src={assets.location_icon} alt="" />
                    {Jobdata.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <img src={assets.person_icon} alt="" />
                    {Jobdata.level}
                  </span>
                  <span className="flex items-center gap-2">
                    <img src={assets.money_icon} alt="" />
                    CTC: {kconvert.convertTo(Jobdata.salary)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center">
              <button className="bg-blue-600 p-2.5 px-10 text-white rounded">
                Apply now
              </button>
              <p className="mt-1 text-gray-600">
                Posted {moment(Jobdata.date).fromNow()}
              </p>
            </div>
          </div>

          {/* Job Body */}
          <div className="flex flex-col md:flex-row justify-between items-start">
            {/* Job Description */}
            <div className="w-full lg:w-2/3">
              <h2 className="font-bold text-2xl mb-4">Job description</h2>
              <div
                className="rich-text"
                dangerouslySetInnerHTML={{ __html: Jobdata.description }}
              ></div>
              <button className="bg-blue-600 p-2.5 px-10 text-white rounded mt-10">
                Apply now
              </button>
            </div>

            {/* More Jobs Section */}
            <div className="w-full lg:w-1/3 mt-8 lg:mt-0 lg:mt-8 space-y-5">
              <h2 className="font-bold text-xl mb-4">
                More jobs from {Jobdata?.companyId?.name}
              </h2>
              {jobs
                ?.filter(
                  (job) =>
                    job._id !== Jobdata?._id &&
                    job.companyId?._id === Jobdata?.companyId?._id
                )
                .slice(0, 4)
                .map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
            </div>
          </div>
        </div>
      </div>
      <Fileooter/>
    </>
  ) : (
    <Loading />
  );
};

export default Apply;
