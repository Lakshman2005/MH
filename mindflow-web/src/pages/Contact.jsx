import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="contact-page section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Get in Touch</h2>
          <p>We're here to support your mental health journey. Reach out anytime.</p>
        </div>

        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', marginTop: '3rem' }}>
          <div className="contact-info">
            <div className="card glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3>Support Channels</h3>
              <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <Mail color="var(--primary)" />
                  <div>
                    <p style={{ fontWeight: '600' }}>Email Us</p>
                    <p style={{ color: 'var(--text-muted)' }}>support@mindflow.ai</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <Phone color="var(--primary)" />
                  <div>
                    <p style={{ fontWeight: '600' }}>Call Us</p>
                    <p style={{ color: 'var(--text-muted)' }}>+91 98765 43210</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <MapPin color="var(--primary)" />
                  <div>
                    <p style={{ fontWeight: '600' }}>Our Office</p>
                    <p style={{ color: 'var(--text-muted)' }}>MBU Campus, Tirupati, AP, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="card glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>First Name</label>
                  <input type="text" placeholder="John" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text-main)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Last Name</label>
                  <input type="text" placeholder="Doe" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text-main)' }} />
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text-main)' }} />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                <textarea rows="5" placeholder="How can we help you?" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text-main)' }}></textarea>
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
