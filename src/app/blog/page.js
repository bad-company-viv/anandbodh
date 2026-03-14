import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeaturedInsights from "@/components/FeaturedInsights";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "Blog | Anandbodh™ – Wellness Articles & Insights",
  description: "Read our latest articles on wellness, Ayurveda, meditation, and lifestyle disorder reversal.",
};

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Meditation as Medicine: The Science of Stillness",
      category: "Meditation",
      date: "March 10, 2025",
      excerpt: "Discover how meditation rewires your brain and reduces chronic stress at the cellular level.",
      image: "🧘",
    },
    {
      id: 2,
      title: "Emotional Detox: Healing Beyond the Physical Body",
      category: "Emotional Health",
      date: "March 8, 2025",
      excerpt: "Learn how emotional patterns stored in tissues can be released through holistic practices.",
      image: "💚",
    },
    {
      id: 3,
      title: "Living In Tune: How Dosha Balance Creates Life Balance",
      category: "Ayurveda",
      date: "March 5, 2025",
      excerpt: "Understand your unique constitution and achieve balance through Ayurvedic wisdom.",
      image: "☯️",
    },
    {
      id: 4,
      title: "When Disease Becomes Cure: A Medical View on Acute Illness",
      category: "Health Science",
      date: "March 1, 2025",
      excerpt: "Explore how acute illnesses can be transformative opportunities for deeper healing.",
      image: "🩺",
    },
    {
      id: 5,
      title: "Inner Energy, Outer Health: The Secret Path to Healing",
      category: "Spiritual Health",
      date: "February 25, 2025",
      excerpt: "Connect your inner spiritual energy with outer physical wellness.",
      image: "✨",
    },
    {
      id: 6,
      title: "The Gut-Brain Connection: Why Your Digestion Affects Your Mind",
      category: "Physical Health",
      date: "February 20, 2025",
      excerpt: "Discover the powerful link between gut health and mental clarity.",
      image: "🧠",
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Wellness Blog</h1>
            <p>Evidence-based insights on health, wellness, and lifestyle transformation</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="blog-grid">
              {blogPosts.map((post) => (
                <article key={post.id} className="blog-card">
                  <div className="blog-image">{post.image}</div>
                  <div className="blog-content">
                    <span className="blog-category">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-footer">
                      <span className="blog-date">{post.date}</span>
                      <a href="#" className="blog-link">Read More →</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}