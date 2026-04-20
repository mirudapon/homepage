import { Link } from 'react-router-dom';

const About = () => (
  <div className="container" style={{ display: 'block', maxWidth: '600px' }}>
    <section className="profile">
      <Link to="/" className="view-more-btn" style={{ width: 'fit-content', marginBottom: '20px' }}>
        <i className="ti ti-arrow-left"></i>
        <span>Back to Home</span>
      </Link>
      <h1 className="name">About Me</h1>
      <p className="bio">
        I am a passionate developer based in Taiwan. I love building things that live on the internet.
      </p>
    </section>
    
    <section className="section">
      <h2 className="section-title"><i className="ti ti-history"></i> My Journey</h2>
      <div className="card">
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          Started with simple HTML/CSS sites, then moved into the React ecosystem. 
          Now I focus on building scalable full-stack applications and exploring modern web technologies.
        </p>
      </div>
    </section>
  </div>
);

export default About;
