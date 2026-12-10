import Link from 'next/link';

export const metadata = {
  title: 'About Us',
};

export default function AboutPage() {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>About Wafa Trust</h1>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> About Us
          </div>
        </div>
      </div>

      <section className="page-content">
        <div className="container">
          <div className="content-body">
            <h2>Our Story</h2>
            <p>
              At Wafa Educational & Charitable Trust, our mission is to empower, educate, and uplift communities across our nation through holistic, sustainable, and compassionate initiatives. We are committed to making a meaningful and lasting impact on the lives of the underprivileged, marginalized, and underserved.
            </p>
            <p>
              Founded on the principles of empathy, integrity, and solidarity, we believe that everyone deserves the opportunity to thrive and reach their full potential. Through our various programs and projects, we strive to address pressing social, economic, and environmental challenges, fostering positive change from the ground up.
            </p>
            <img src="/assets/about.jpg" alt="About Us" />
            
            <h3>What We Do</h3>
            <p>
              Our organization is driven by a deep sense of social responsibility and a firm belief in the power of collective action. Whether it's providing access to quality education, healthcare services, clean water, or livelihood opportunities, we work tirelessly to create a more equitable and inclusive society for all.
            </p>
            <ul>
              <li><strong>Education:</strong> Establishing schools and providing resources to ensure every child has access to quality education.</li>
              <li><strong>Healthcare:</strong> Organizing medical camps and supporting treatments for the needy.</li>
              <li><strong>Water & Sanitation:</strong> Building borewells and handpumps in areas with scarce water resources.</li>
              <li><strong>Community Development:</strong> Providing food, shelter, and empowerment programs for marginalized groups.</li>
            </ul>

            <h3>Founder &amp; Chairman&apos;s Message</h3>
            <div style={{ background: 'var(--color-bg-alt)', padding: '2rem', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--color-primary)', margin: '1.5rem 0' }}>
              <p><strong>Dear Friends, Respected Supporters, Donors and Well-wishers,</strong></p>
              <p><strong>Assalamu Alaikum, Rahmatullahi Wa Barakatuh!</strong></p>
              <p>
                It is a matter of great joy and honor for us that &ldquo;Wafa Educational and Charitable Trust&rdquo; continues its services for the betterment of society. Our goal is to bring positive changes in the fields of education, health, and welfare so that every individual can live a dignified life.
              </p>
              <p>
                Alhamdulillah, so far hundreds of orphans and needy children have been provided with educational opportunities, widows and deserving families are being supported, and youth are being provided with employment opportunities through technical training. We are determined to further expand the scope of these services and reach every needy person.
              </p>
              <p>
                Alhamdulillah, through our efforts, many orphans have been provided with educational opportunities, and financial assistance is being provided to needy families. We are determined to start more scholarships, medical facilities and technical training programs so that the poor and helpless people can become independent.
              </p>
              <p>
                Since our inception, we have achieved many notable milestones, including educational sponsorship of orphans and needy children, financial assistance to widows and deserving families, and provision of facilities in the health sector. Through our training programs, we are providing better employment opportunities by making the youth skilled, so that they can become independent and live a dignified life.
              </p>
              <p>
                We are proud that despite our limited resources, with the grace and mercy of Allah and the help of philanthropists like you, we have adorned hundreds of orphans and needy children with the jewel of education, sponsored widows and destitute families, and provided health and employment opportunities. We are determined to expand these services further and reach every needy person.
              </p>
              <p>
                All these achievements are the result of your cooperation and prayers. I request you all to stay with us in this mission and make it more successful through your prayers, cooperation, and financial assistance. May Allah grant us more success in serving the people. Amen.
              </p>
              <p style={{ marginBottom: 0 }}>
                And peace,<br />
                <strong>Mohammad Shakir Wafa</strong><br />
                Chairman, Wafa Educational and Charitable Trust
              </p>
            </div>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <Link href="/mission" className="btn btn-primary" style={{ marginRight: '1rem' }}>
                Our Mission
              </Link>
              <Link href="/vision" className="btn btn-outline">
                Our Vision
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
