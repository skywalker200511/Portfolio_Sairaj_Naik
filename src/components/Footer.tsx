import { profile } from '../data/profile';

export const Footer = () => {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 md:px-12 bg-bg-primary border-t border-text-primary/10">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        
        <div className="flex flex-col gap-2">
          <h4 className="text-xl font-bold tracking-tight uppercase">{profile.name}</h4>
          <p className="text-text-primary/60 font-medium">{profile.title}</p>
          <p className="text-text-primary/40 text-sm mt-4">
            &copy; {new Date().getFullYear()} SAIRAJ NAIK
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-4">
          <div className="flex gap-6 text-sm font-bold tracking-widest uppercase text-text-primary/60">
            <a href={`mailto:${profile.email}`} className="hover:text-accent transition-colors">Email</a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
          </div>
          
          <a 
            href="#home" 
            onClick={scrollToTop}
            className="text-xs font-bold tracking-widest uppercase hover:text-accent transition-colors mt-4"
          >
            BACK TO TOP ↑
          </a>
        </div>

      </div>
    </footer>
  );
};
