
import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";

function UserDashboard() {
  const [topics, setTopics] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadTopics() {
      try {
        const response = await fetch(
          "http://localhost:8080/topics/all"
        );

        if (!response.ok) {
          throw new Error("Unable to load topics");
        }

        const data = await response.json();
        setTopics(data);
      } catch (error) {
        console.error(error);
        setMessage("Unable to connect to topics service.");
      }
    }

    loadTopics();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container py-4">
        <h2>User Dashboard</h2>
        <p>Welcome to your Quiz Application!</p>

        <h4 className="mt-4 mb-3">Available Quiz Topics</h4>

        {message && (
          <div className="alert alert-danger">{message}</div>
        )}

        <div className="row">
          {topics.length === 0 ? (
            <div className="col-12">
              <div className="alert alert-info">
                No quiz topics available yet.
              </div>
            </div>
          ) : (
            topics.map((topic) => (
              <div className="col-md-4 mb-3" key={topic.id}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title">
                      {topic.title}
                    </h5>

                    <p className="card-text">
                      {topic.description}
                    </p>

                    <button
                      className="btn btn-primary"
                      disabled
                    >
                      Start Quiz
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
