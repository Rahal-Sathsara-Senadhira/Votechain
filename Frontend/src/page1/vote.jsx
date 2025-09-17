// Vote.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Vote = () => {
  const navigate = useNavigate();
  
  // Sample polls (replace with API/backend data)
  const [polls, setPolls] = useState([
    {
      id: 1,
      title: "Best Hackathon Team 2025",
      description: "Vote for the team you think did the best work!",
      options: ["Team A", "Team B", "Team C"],
      voted: false,
    },
    {
      id: 2,
      title: "Favorite Programming Language",
      description: "Choose your preferred language.",
      options: ["Python", "JavaScript", "C++"],
      voted: false,
    },
  ]);

  const handleVote = (pollId, option) => {
    // Here you would call your blockchain/backend API to record the vote
    alert(`You voted for "${option}" in poll ${pollId}`);
    // Mark poll as voted locally
    setPolls((prev) =>
      prev.map((p) =>
        p.id === pollId ? { ...p, voted: true, selectedOption: option } : p
      )
    );
  };

  const handleCreateVote = () => {
    // Navigate to the create vote page
    navigate("/create-vote");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Active Votes</h1>
        <button
          onClick={handleCreateVote}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          <span>Create Vote</span>
        </button>
      </div>
      
      {polls.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 mb-4 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-300 mb-2">No active votes</h3>
          <p className="text-gray-500 mb-6">Be the first to create a vote!</p>
          <button
            onClick={handleCreateVote}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-colors duration-300"
          >
            Create Your First Vote
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {polls.map((poll) => (
            <div
              key={poll.id}
              className="bg-gray-800 rounded-2xl shadow-lg p-5 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
            >
              <div>
                <h2 className="text-xl font-semibold mb-2">{poll.title}</h2>
                <p className="text-gray-400 mb-4">{poll.description}</p>
              </div>
              <div className="flex flex-col gap-2">
                {poll.voted ? (
                  <p className="text-green-400 font-medium">
                    You voted for: {poll.selectedOption}
                  </p>
                ) : (
                  poll.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleVote(poll.id, option)}
                      className="bg-blue-600 hover:bg-blue-500 rounded-xl py-2 font-medium transition hover:scale-[1.02]"
                    >
                      {option}
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Vote;