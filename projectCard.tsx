interface ProjectCardProps {
  title: string;
  description: string;
  link?: string;
}

export default function ProjectCard({ title, description, link }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transform transition duration-300">
      <h3 className="text-xl font-bold text-blue-600 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{description}</p>
      {link && (
        <a
          href={link}
          target="_blank"
          className="text-blue-800 font-semibold hover:underline"
        >
          View Project →
        </a>
      )}
    </div>
  );
}



