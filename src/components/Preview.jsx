function Preview() {
  const template = JSON.parse(localStorage.getItem('template')) || { bg: 'bg-white', text: 'text-black' };
  const portfolio = JSON.parse(localStorage.getItem('portfolio')) || {
    name: 'Your Name',
    email: 'your.email@example.com',
    bio: 'Your bio goes here.',
    projects: [],
  };

  return (
    <div className={`min-h-screen ${template.bg} ${template.text}`}>
      <div className="container mx-auto p-4">
        <h2 className="text-4xl font-bold mb-6 text-center">{portfolio.name}'s Portfolio</h2>
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-4"><strong>Email:</strong> {portfolio.email}</p>
          <p className="text-lg mb-4"><strong>Bio:</strong> {portfolio.bio}</p>
          <h3 className="text-2xl font-semibold mb-4">Projects</h3>
          {portfolio.projects.map((project, index) => (
            <div key={index} className="mb-4 p-4 border rounded">
              <h4 className="text-xl font-semibold">{project.title}</h4>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Preview;