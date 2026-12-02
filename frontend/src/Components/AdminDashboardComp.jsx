
import { useEffect, useState } from "react";

function AdminDashboardComp() {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topics, setTopics] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
      setMessage("Unable to load topics.");
    }
  }

  useEffect(() => {
    loadTopics();
  }, []);

  async function addTopic(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/topics/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title,
            description
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Topic creation failed.");
        return;
      }

      setMessage(data.message || "Topic created successfully!");
      setTitle("");
      setDescription("");
      setIsOpen(false);
      await loadTopics();

    } catch (error) {
      console.error(error);
      setMessage("Backend connection failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <h2>Admin Dashboard</h2>
      <p>Manage quiz topics here.</p>

      {message && (
        <div className="alert alert-info">{message}</div>
      )}

      <button
        className="btn btn-primary mb-4"
        onClick={() => setIsOpen(true)}
      >
        <i className="bi bi-plus-circle me-2"></i>
        Create Topic
      </button>

      <h4>Available Topics</h4>

      <div className="row">
        {topics.length === 0 ? (
          <p>No topics available.</p>
        ) : (
          topics.map((topic) => (
            <div className="col-md-4 mb-3" key={topic.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{topic.title}</h5>
                  <p className="card-text">
                    {topic.description}
                  </p>
                  {topic.createdAt && (
                    <small className="text-muted">
                      Created: {topic.createdAt}
                    </small>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {isOpen && (
        <div className="modal-overlay">
          <form className="topic-modal" onSubmit={addTopic}>
            <div className="modal-header">
              <h3>Create Topic</h3>

              <button
                type="button"
                className="close-button"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
            </div>

            <label>Title</label>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter topic title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              className="form-control mb-3"
              placeholder="Enter topic description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Topic"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdminDashboardComp;
