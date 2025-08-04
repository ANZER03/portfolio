import { Gallery4, Gallery4Props } from "./gallery4";
import { projects } from "@/data/projects";

// Transform the real projects into the Gallery4 format
const projectItems = projects.map(project => ({
  id: project.id,
  title: project.title,
  description: project.shortDescription,
  href: `/projects/${project.id}`,
  image: project.imageUrl
}));

const demoData: Gallery4Props = {
  items: projectItems,
};

function Gallery4Demo() {
  return <Gallery4 {...demoData} />;
}

export { Gallery4Demo };