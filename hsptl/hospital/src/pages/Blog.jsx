import React, { useState } from 'react';
import './Blog.css';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = [
    {
      id: 1,
      title: 'Importance of Regular Health Check-ups',
      author: 'Dr. Sarah Khan',
      date: '2025-09-10',
      summary: 'Why regular check-ups are essential for early diagnosis.',
      content: `
        Regular health check-ups help in early detection of diseases, even before symptoms appear. 
        At our hospital, we provide comprehensive check-up packages that include blood tests, physical exams, 
        and consultations with specialists. These check-ups can save lives by detecting issues early.
      `,
    },
    {
      id: 2,
      title: 'COVID-19 Vaccination Drive at Our Hospital',
      author: 'Admin',
      date: '2025-08-25',
      summary: '10,000+ vaccines administered – here’s how we did it.',
      content: `
        Our hospital successfully administered over 10,000 COVID-19 vaccines during our campaign.
        The drive included awareness programs, walk-in counters, and community outreach. 
        We thank our frontline workers and the local community for their support and participation.
      `,
    },
    {
      id: 3,
      title: 'Meet Our New Cardiologist - Dr. Amit Verma',
      author: 'HR Department',
      date: '2025-08-10',
      summary: 'Introducing a new specialist with 15+ years of experience.',
      content: `
        We are excited to welcome Dr. Amit Verma, a senior cardiologist with over 15 years of experience 
        in interventional cardiology. Dr. Verma will be available for consultations Monday through Friday. 
        Book your appointment now for heart health checkups.
      `,
    },
  ];

  return (
    <div className="blog-page">
      <h2>Hospital Blog</h2>

      {!selectedPost &&
        posts.map((post) => (
          <div key={post.id} className="blog-post">
            <h3>{post.title}</h3>
            <p><strong>By:</strong> {post.author} | <strong>Date:</strong> {post.date}</p>
            <p>{post.summary}</p>
            <button onClick={() => setSelectedPost(post)}>📄 View Details</button>
          </div>
        ))}

      {selectedPost && (
        <div className="blog-post-details">
          <h3>{selectedPost.title}</h3>
          <p><strong>By:</strong> {selectedPost.author} | <strong>Date:</strong> {selectedPost.date}</p>
          <p style={{ whiteSpace: 'pre-wrap' }}>{selectedPost.content}</p>
          <button onClick={() => setSelectedPost(null)}>⬅ Back to Blog</button>
        </div>
      )}
    </div>
  );
};

export default Blog;