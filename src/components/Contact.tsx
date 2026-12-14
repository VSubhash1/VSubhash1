import { PROFILE } from '../data/portfolio';
import { Footer } from './Footer';

export function Contact() {
  return (
    <section id="contact" className="contact-footer">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <div className="contact-eyebrow">Let&apos;s connect</div>
            <h2 className="contact-h2">
              Have an interesting problem to solve? Let&apos;s build something.
            </h2>
            <p className="contact-sub">
              I&apos;m always interested in connecting with people working on AI, machine learning,
              software engineering and innovative technology. Feel free to reach out for
              opportunities, collaborations or a conversation.
            </p>

            <div className="contact-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-lg btn-yellow">
                Say hello ↗
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg btn-dark-outline"
              >
                Download resume ↗
              </a>
            </div>
          </div>

          <div className="contact-info-list">
            <div>
              <div className="contact-info-label">Email me at</div>
              <a href={`mailto:${PROFILE.email}`} className="contact-info-val">
                {PROFILE.email}
              </a>
            </div>

            <div>
              <div className="contact-info-label">Call</div>
              <a href={PROFILE.phoneHref} className="contact-info-val">
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <div className="contact-info-label">Location</div>
              <span className="contact-info-val">{PROFILE.location}</span>
            </div>

            <div>
              <div className="contact-info-label">Follow</div>
              <div className="contact-social-row">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-val"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-val"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
