import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "Wake Up Life Program | Anandbodh™",
  description: "Discover your true potential. The WakeUp Score Assessment reveals your unique wellness path.",
};

export default function WakeUpLifePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Wake Up Life Program</h1>
            <p>Discover your unique wellness path with the WakeUp Score Assessment</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="program-intro">
              <h2>Awaken to Your Potential</h2>
              <p>
                The WakeUp Score Assessment is your personalized roadmap to wellness. It evaluates your unique 
                constitution, stress patterns, lifestyle habits, and true purpose to create a customized wellness 
                journey designed specifically for you.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="assessment-process">
              <h2>How It Works</h2>
              <div className="process-steps">
                <div className="process-step">
                  <div className="step-icon">📋</div>
                  <h3>Take the Assessment</h3>
                  <p>Answer comprehensive questions about your health, lifestyle, and goals.</p>
                </div>
                <div className="process-step">
                  <div className="step-icon">🔍</div>
                  <h3>Get Your Score</h3>
                  <p>Receive your personalized WakeUp Score and detailed analysis.</p>
                </div>
                <div className="process-step">
                  <div className="step-icon">🎯</div>
                  <h3>Personalized Plan</h3>
                  <p>Get a customized wellness plan tailored to your unique needs.</p>
                </div>
                <div className="process-step">
                  <div className="step-icon">🚀</div>
                  <h3>Start Your Journey</h3>
                  <p>Begin your transformation with expert guidance and community support.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--cream)" }}>
          <div className="container">
            <div className="score-insights">
              <h2>What Your WakeUp Score Reveals</h2>
              <div className="insights-grid">
                <div className="insight-card">
                  <h3>🧬 Your Constitution</h3>
                  <p>Understand your unique mind-body type and how it affects your health.</p>
                </div>
                <div className="insight-card">
                  <h3>😰 Stress Patterns</h3>
                  <p>Identify how chronic stress manifests in your life and body.</p>
                </div>
                <div className="insight-card">
                  <h3>🏥 Health Status</h3>
                  <p>Get insights into your current health markers and risk factors.</p>
                </div>
                <div className="insight-card">
                  <h3>🎯 Life Purpose</h3>
                  <p>Discover your true purpose and align it with your wellness goals.</p>
                </div>
                <div className="insight-card">
                  <h3>💪 Strengths</h3>
                  <p>Identify your natural strengths and how to leverage them.</p>
                </div>
                <div className="insight-card">
                  <h3>🛤️ Wellness Path</h3>
                  <p>Get a personalized roadmap for your wellness transformation.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="score-benefits">
              <h2>Benefits of the WakeUp Score</h2>
              <ul className="benefits-list">
                <li>✅ Personalized wellness recommendations</li>
                <li>✅ Understand your unique health profile</li>
                <li>✅ Identify root causes of health issues</li>
                <li>✅ Get a clear action plan for transformation</li>
                <li>✅ Track your progress over time</li>
                <li>✅ Access expert guidance based on your score</li>
                <li>✅ Join a community with similar wellness goals</li>
                <li>✅ Achieve sustainable health transformation</li>
              </ul>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}