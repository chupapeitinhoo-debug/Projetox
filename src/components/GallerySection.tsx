import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Play, Eye, Download, Heart } from 'lucide-react';
import gallery1 from '@/assets/gallery-1.png';
import gallery2 from '@/assets/gallery-2.png';
import gallery3 from '@/assets/gallery-3.png';
import gallery4 from '@/assets/gallery-4.png';
import gallery5 from '@/assets/gallery-5.png';
import gallery6 from '@/assets/gallery-6.png';

export function GallerySection() {
  const { t } = useLanguage();

  const projects = [
    { 
      image: gallery1, 
      name: 'Cyber Warrior', 
      creator: '@eugene_3d',
      views: '24.5K',
      likes: '1.2K',
      category: 'Character'
    },
    { 
      image: gallery2, 
      name: 'Arcane Mage', 
      creator: '@fantasy_artist',
      views: '18.3K',
      likes: '892',
      category: 'Character'
    },
    { 
      image: gallery3, 
      name: 'Android Unit', 
      creator: '@scifi_master',
      views: '32.1K',
      likes: '2.1K',
      category: 'Robot'
    },
    { 
      image: gallery4, 
      name: 'Steam Explorer', 
      creator: '@retro_forge',
      views: '15.7K',
      likes: '756',
      category: 'Character'
    },
    { 
      image: gallery5, 
      name: 'Xeno Entity', 
      creator: '@alien_designs',
      views: '28.9K',
      likes: '1.8K',
      category: 'Creature'
    },
    { 
      image: gallery6, 
      name: 'Royal Knight', 
      creator: '@medieval_3d',
      views: '21.4K',
      likes: '1.1K',
      category: 'Character'
    },
  ];

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-neon-pink/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/3 rounded-full blur-[200px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple/10 border border-neon-purple/30 mb-6 animate-fade-in">
            <Play className="w-4 h-4 text-neon-purple" />
            <span className="text-sm text-neon-purple font-medium">MARMOSET TOOLBAG STYLE</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 animate-fade-in">
            <span className="gradient-text">{t.gallery.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Gallery Grid - Marmoset Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.name}
              className="group relative animate-fade-in"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {/* Card */}
              <div className="relative bg-card/30 backdrop-blur-md rounded-2xl overflow-hidden border border-border/30 transition-all duration-500 hover:border-neon-cyan/50 hover:shadow-[0_0_40px_rgba(0,255,255,0.15)]">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-neon-purple/80 text-primary-foreground backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                    <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-neon-cyan/20 transition-colors border border-border/50">
                      <Heart className="w-5 h-5 text-neon-pink" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-neon-cyan/20 transition-colors border border-border/50">
                      <Download className="w-5 h-5 text-neon-cyan" />
                    </button>
                  </div>

                  {/* View 3D Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="px-6 py-3 rounded-full bg-neon-cyan/90 text-background font-bold flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-neon-cyan">
                      <Eye className="w-5 h-5" />
                      View in 3D
                    </button>
                  </div>
                  
                  {/* Scan Line Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
                    <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent animate-scan-line" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-orbitron font-bold text-lg mb-1 group-hover:text-neon-cyan transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{project.creator}</p>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-3 border-t border-border/30">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Eye className="w-4 h-4" />
                      <span>{project.views}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Heart className="w-4 h-4" />
                      <span>{project.likes}</span>
                    </div>
                  </div>
                </div>

                {/* Glow Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-neon-cyan/0 group-hover:border-neon-cyan/30 transition-colors duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90 text-primary-foreground font-bold px-8 py-6 text-lg"
          >
            {t.gallery.viewAll}
          </Button>
        </div>
      </div>
    </section>
  );
}
