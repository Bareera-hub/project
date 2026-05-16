import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function Editor() {
  const [portfolio, setPortfolio] = useState({
    name: '',
    email: '',
    bio: '',
    projects: [{ title: '', description: '' }],
  });

  const handleChange = (e, index = null) => {
    if (index !== null) {
      const newProjects = [...portfolio.projects];
      newProjects[index][e.target.name] = e.target.value;
      setPortfolio({ ...portfolio, projects: newProjects });
    } else {
      setPortfolio({ ...portfolio, [e.target.name]: e.target.value });
    }
  };

  const addProject = () => {
    setPortfolio({
      ...portfolio,
      projects: [...portfolio.projects, { title: '', description: '' }],
    });
  };

  const savePortfolio = async () => {
    try {
      await axios.post('http://localhost:5000/api/portfolio', portfolio);
      toast.success('Portfolio saved successfully!');
      localStorage.setItem('portfolio', JSON.stringify(portfolio));
    } catch (error) {
      toast.error('Error saving portfolio');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Portfolio Editor</h2>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={portfolio.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={portfolio.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Bio</label>
          <textarea
            name="bio"
            value={portfolio.bio}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          ></textarea>
        </div>
        <h3 className="text-xl font-semibold mb-2">Projects</h3>
        {portfolio.projects.map((project, index) => (
          <div key={index} className="mb-4 p-4 border rounded">
            <label className="block text-gray-700">Project Title</label>
            <input
              type="text"
              name="title"
              value={project.title}
              onChange={(e) => handleChange(e, index)}
              className="w-full p-2 border rounded"
            />
            <label className="block text-gray-700 mt-2">Description</label>
            <textarea
              name="description"
              value={project.description}
              onChange={(e) => handleChange(e, index)}
              className="w-full p-2 border rounded"
            ></textarea>
          </div>
        ))}
        <button
          onClick={addProject}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-4"
        >
          Add Project
        </button>
        <button
          onClick={savePortfolio}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          Save Portfolio
        </button>
      </div>
    </div>
  );
}

export default Editor;