import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

// --- Types ---
interface WeatherData {
  temp: number;
  icon: string;
  desc: string;
  humidity: number;
  windSpeed: number;
  location: string;
}

const WEATHER_CODES: Record<number, { icon: string; desc: string }> = {
  0: { icon: 'ti-sun', desc: '晴天' },
  1: { icon: 'ti-cloud-sun', desc: '大致晴朗' },
  2: { icon: 'ti-cloud-sun', desc: '局部多雲' },
  3: { icon: 'ti-cloud', desc: '多雲' },
  45: { icon: 'ti-mist', desc: '霧' },
  48: { icon: 'ti-mist', desc: '霧凇' },
  51: { icon: 'ti-cloud-drizzle', desc: '小毛雨' },
  53: { icon: 'ti-cloud-drizzle', desc: '毛雨' },
  55: { icon: 'ti-cloud-drizzle', desc: '大毛雨' },
  61: { icon: 'ti-cloud-rain', desc: '小雨' },
  63: { icon: 'ti-cloud-rain', desc: '中雨' },
  65: { icon: 'ti-cloud-rain', desc: '大雨' },
  71: { icon: 'ti-cloud-snow', desc: '小雪' },
  73: { icon: 'ti-cloud-snow', desc: '中雪' },
  75: { icon: 'ti-cloud-snow', desc: '大雪' },
  80: { icon: 'ti-cloud-rain', desc: '陣雨' },
  81: { icon: 'ti-cloud-rain', desc: '中陣雨' },
  82: { icon: 'ti-cloud-storm', desc: '大陣雨' },
  95: { icon: 'ti-cloud-storm', desc: '雷暴' },
  96: { icon: 'ti-cloud-storm', desc: '雷暴夾雹' },
  99: { icon: 'ti-cloud-storm', desc: '強雷暴夾雹' },
};

const Profile = () => (
  <section className="profile">
    <div className="avatar-container">
      <div className="avatar">
        <span className="avatar-text">KY</span>
      </div>
      <div className="status-badge">
        <span className="status-dot"></span>
        <span className="status-text">Available for projects</span>
      </div>
    </div>
    <h1 className="name">KY</h1>
    <p className="bio">Full-stack Developer & Designer. Crafting digital experiences with precision and passion. <i className="ti ti-sparkles"></i></p>
    
    <div className="social-links">
      <a href="https://github.com" target="_blank" rel="noopener" className="social-item" title="GitHub"><i className="ti ti-brand-github"></i></a>
      <a href="https://instagram.com" target="_blank" rel="noopener" className="social-item" title="Instagram"><i className="ti ti-brand-instagram"></i></a>
      <a href="https://twitter.com" target="_blank" rel="noopener" className="social-item" title="X (Twitter)"><i className="ti ti-brand-x"></i></a>
      <a href="https://linkedin.com" target="_blank" rel="noopener" className="social-item" title="LinkedIn"><i className="ti ti-brand-linkedin"></i></a>
      <a href="mailto:hello@example.com" className="social-item" title="Email"><i className="ti ti-mail"></i></a>
    </div>

    <div className="sidebar-links">
      <Link to="/about" className="sidebar-link-item"><i className="ti ti-user"></i><span>About Me</span></Link>
      <a href="#" className="sidebar-link-item"><i className="ti ti-file-text"></i><span>My Resume</span></a>
      <a href="#" className="sidebar-link-item"><i className="ti ti-notebook"></i><span>Personal Blog</span></a>
    </div>
  </section>
);

const WeatherCard = () => {
  const { data, isLoading, error } = useQuery<WeatherData>({
    queryKey: ['weather'],
    queryFn: async () => {
      let lat = 25.033, lon = 121.565, location = '台北';
      try {
        const pos = await new Promise<GeolocationPosition>((res, rej) => 
          navigator.geolocation.getCurrentPosition(res, rej, { timeout: 5000 })
        );
        lat = pos.coords.latitude;
        lon = pos.coords.longitude;
        location = ''; 
      } catch (e) {
        console.log("Using default location");
      }
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`);
      const json = await res.json();
      const current = json.current;
      const config = WEATHER_CODES[current.weather_code] || { icon: 'ti-thermometer', desc: '未知' };
      return { temp: Math.round(current.temperature_2m), icon: config.icon, desc: config.desc, humidity: current.relative_humidity_2m, windSpeed: current.wind_speed_10m, location };
    },
    staleTime: 1000 * 60 * 15,
  });

  return (
    <div className="card weather-card">
      <div className="card-header"><span className="card-icon"><i className="ti ti-sun"></i></span><span className="card-title">天氣</span></div>
      <div className="weather-content">
        {isLoading ? <div className="weather-loading">載入中...</div> : error ? <div className="weather-error">無法取得資訊</div> : (
          <>
            <div className="weather-main"><span className="weather-temp">{data?.temp}°</span><span className="weather-icon"><i className={`ti ${data?.icon}`}></i></span></div>
            <div className="weather-desc">{data?.desc}{data?.location && `（${data.location}）`}</div>
            <div className="weather-details">
              <span className="weather-detail"><i className="ti ti-droplet"></i> {data?.humidity}%</span>
              <span className="weather-detail"><i className="ti ti-wind"></i> {data?.windSpeed} km/h</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ClockCard = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="card clock-card">
      <div className="card-header"><span className="card-icon"><i className="ti ti-clock"></i></span><span className="card-title">時間</span></div>
      <div className="clock-content">
        <div className="time">{now.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}</div>
        <div className="date">{now.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' })}</div>
      </div>
    </div>
  );
};

const Home = () => (
  <div className="container">
    <Profile />
    <div className="content-wrapper">
      <section className="info-cards">
        <WeatherCard />
        <ClockCard />
      </section>
      <section className="section">
        <h2 className="section-title"><i className="ti ti-tool"></i> Tech Stack</h2>
        <div className="skills-grid">
          {['TypeScript', 'React', 'Node.js', 'Python', 'Tailwind', 'PostgreSQL', 'Docker', 'AWS'].map(skill => (
            <div key={skill} className="skill-tag">{skill}</div>
          ))}
        </div>
      </section>
      <section className="section">
        <h2 className="section-title"><i className="ti ti-code"></i> Recent Projects</h2>
        <div className="projects-list">
          {[
            { title: 'Nova Dashboard', desc: 'A high-performance monitoring tool for distributed systems.' },
            { title: 'EcoTrack App', desc: 'Mobile application for carbon footprint tracking and reduction.' }
          ].map(project => (
            <div key={project.title} className="project-card">
              <div className="project-info"><h3>{project.title}</h3><p>{project.desc}</p></div>
              <i className="ti ti-arrow-up-right project-link"></i>
            </div>
          ))}
          <a href="#" className="view-more-btn"><span>查看更多專案</span><i className="ti ti-arrow-right"></i></a>
        </div>
      </section>
    </div>
  </div>
);

export default Home;
