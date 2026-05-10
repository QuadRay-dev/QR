import { 
  ArrowUpRight, Sparkles, Palette, PenTool, Layers, Type, Aperture, Camera, Brush, Box, Wand2, Monitor, Laptop
} from 'lucide-react';

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-center gap-3 mb-4">
    <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
    <span className="uppercase tracking-[0.22em] text-[11px] text-white/70">{children}</span>
    <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
  </div>
);

const TimelineItem = ({ year, role, company }: { year: string; role: string; company: string }) => (
  <>
    <span className="text-white/85 text-sm">{year}</span>
    <Sparkles className="h-3 w-3 text-white/60" strokeWidth={1.5} />
    <span className="text-white/85 text-sm truncate">{role}</span>
    <span className="text-white/50 text-sm text-right truncate">{company}</span>
  </>
);

const VideoBackground = ({ src }: { src: string }) => (
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover rounded-2xl"
    src={src}
  />
);

const MarqueeRow = ({ icons, direction }: { icons: React.ReactNode[]; direction: 'left' | 'right' }) => {
  const duplicatedIcons = [...icons, ...icons];
  return (
    <div className="overflow-hidden relative">
      <div 
        className={`flex gap-3 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
        style={{ 
          width: 'max-content',
          maskImage: 'linear-gradient(to_right,transparent,black_8%,black_92%,transparent)',
          WebkitMaskImage: 'linear-gradient(to_right,transparent,black_8%,black_92%,transparent)'
        }}
      >
        {duplicatedIcons.map((Icon, idx) => (
          <div key={idx} className="liquid-glass h-14 w-14 md:h-16 md:w-16 rounded-xl flex items-center justify-center shrink-0">
            {Icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const row1Icons = [
    <Monitor key="monitor1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Laptop key="laptop1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Palette key="palette1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <PenTool key="pentool1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Layers key="layers1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Type key="type1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Aperture key="aperture1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Camera key="camera1row" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
  ];

  const row2Icons = [
    <Camera key="camera1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Brush key="brush1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Box key="box1" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Wand2 key="wand21" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Monitor key="monitor2" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Laptop key="laptop2" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Type key="type2" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
    <Layers key="layers2" className="h-6 w-6 text-white/80" strokeWidth={1.5} />,
  ];

  return (
    <section className="min-h-screen lg:h-screen bg-[#0a0a0a] px-4 sm:px-6 md:px-10 lg:px-14 py-6 sm:py-8 md:py-10">
      {/* Header */}
      <header className="max-w-3xl mb-6 sm:mb-8 md:mb-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6">
          <div>
            <h1 className="text-[28px] sm:text-3xl md:text-4xl lg:text-[44px] leading-[1.15] font-normal tracking-tight text-white mb-3">
              Hi, I'm Max Reed!
            </h1>
            <p className="text-sm md:text-[15px] leading-[1.6] text-white/60 max-w-3xl">
              A London-based independent creator shaping sharp visual systems, web-ready products, and story-first campaigns. With a decade of craft behind me, I help ideas move with focus and intention.
            </p>
          </div>
          <button className="liquid-glass rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-medium text-white hover:bg-white/5 transition-colors self-start md:self-auto">
            Let's Team Up Today
          </button>
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        
        {/* Column 1 - Background Card */}
        <div className="rounded-2xl bg-black relative overflow-hidden min-h-[280px] md:min-h-0">
          <VideoBackground src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_150203_44a5bd32-516a-47ce-a077-8acbf9aa8991.mp4" />
          <div className="relative z-10 p-5 md:p-6 h-full flex flex-col">
            <SectionLabel>BACKGROUND</SectionLabel>
            <div className="mt-auto grid grid-cols-[auto_auto_1fr_auto] gap-x-3 gap-y-2 items-center">
              <TimelineItem year="2023-Now" role="Freelance Creative" company="Solo Studio" />
              <TimelineItem year="2020-2023" role="Head of Brand Design" company="Rove Studio" />
              <TimelineItem year="2017-2020" role="Visual Stylist" company="Ember Works" />
            </div>
          </div>
        </div>

        {/* Column 2 - Stacked */}
        <div className="flex flex-col md:grid md:grid-rows-[auto_1fr] gap-4 md:gap-5">
          
          {/* Client Voice Card */}
          <div className="rounded-2xl bg-[#324444] p-5 md:p-6 noise-overlay relative flex flex-col">
            <div className="flex items-center gap-3 mb-4 justify-start">
              <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
              <span className="uppercase tracking-[0.22em] text-[11px] text-white/70">CLIENT VOICE</span>
              <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
            </div>
            <blockquote className="text-[13px] sm:text-[13.5px] leading-[1.6] text-white/85 mb-4 flex-grow">
              "Max reshaped our image with a degree of finesse and vision that surpassed what we'd hoped for. The process felt graceful, and the outcomes speak for themselves."
            </blockquote>
            <cite className="text-sm font-medium text-white not-italic">
              Elena Brooks<span className="text-white/50 font-normal">, Creative Director — Halcyon</span>
            </cite>
          </div>

          {/* 10M+ Card */}
          <div className="rounded-2xl bg-black relative overflow-hidden flex flex-col items-center justify-center min-h-[180px] md:min-h-0">
            <VideoBackground src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4" />
            <div className="relative z-10 text-center">
              <div className="text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-light tracking-tight drop-shadow-lg text-white">
                10M+
              </div>
              <p className="text-sm text-white/85 mt-1">Raised for startups</p>
            </div>
          </div>
        </div>

        {/* Column 3 - Stacked */}
        <div className="flex flex-col gap-4 md:gap-5">
          
          {/* Daily Software Card */}
          <div className="rounded-2xl bg-black relative overflow-hidden p-5 md:p-6">
            <VideoBackground src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4" />
            <div className="relative z-10">
              <SectionLabel>DAILY SOFTWARE</SectionLabel>
              <div className="space-y-3 mt-4">
                <MarqueeRow icons={row1Icons} direction="left" />
                <MarqueeRow icons={row2Icons} direction="right" />
              </div>
            </div>
          </div>

          {/* Reach Me Card */}
          <div className="rounded-2xl bg-[#324444] p-5 md:p-6 noise-overlay relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
                <span className="uppercase tracking-[0.22em] text-[11px] text-white/70">REACH ME</span>
                <Sparkles className="h-3 w-3 text-white/70" strokeWidth={1.5} />
              </div>
              <button className="liquid-glass h-9 w-9 rounded-full flex items-center justify-center hover:bg-white/5 transition-colors">
                <ArrowUpRight className="h-4 w-4 text-white" strokeWidth={1.5} />
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-white/85">
                <span className="text-white/50">Email:</span> hi@maxreed.com
              </p>
              <p className="text-sm text-white/85">
                <span className="text-white/50">Phone:</span> +44 207 81 63
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
