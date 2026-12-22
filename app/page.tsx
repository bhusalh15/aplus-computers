function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h13m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="welcome-page" id="top">
      <header className="welcome-header">
        <a className="welcome-brand" href="#top" aria-label="A+ Computers home">
          <span className="brand-mark" aria-hidden="true">
            A<span>+</span>
          </span>
          <span className="brand-copy">
            <strong>A+ Computers</strong>
            <small>TECH FOR WHAT&apos;S NEXT</small>
          </span>
        </a>

        <span className="header-note">
          <span className="status-dot" />
          Your friendly neighborhood tech store
        </span>
      </header>

      <main className="welcome-main" aria-labelledby="welcome-title">
        <section className="welcome-copy">
          <p className="welcome-kicker">
            <span aria-hidden="true">✳</span>
            A+ COMPUTERS
          </p>
          <h1 id="welcome-title">
            Welcome to
            <br />
            <span>A+ Computers.</span>
          </h1>
          <p className="welcome-description">
            Good technology makes life better. Friendly people make it easier.
            We&apos;re here to help you feel right at home.
          </p>
          <a className="welcome-button" href="#welcome-note">
            <span>Come on in</span>
            <ArrowIcon />
          </a>
          <p className="welcome-signoff">
            <span aria-hidden="true">✦</span>
            A friendly place for everything you do next.
          </p>
        </section>

        <div className="welcome-art" aria-hidden="true">
          <div className="art-halo art-halo-large" />
          <div className="art-halo art-halo-small" />
          <span className="art-sparkle sparkle-one">✳</span>
          <span className="art-sparkle sparkle-two">✦</span>

          <div className="art-card">
            <div className="art-card-header">
              <span>A+ / WELCOME EDITION</span>
              <span className="art-card-dot" />
            </div>
            <div className="art-symbol">
              A<span>+</span>
            </div>
            <div className="art-card-title">
              <span>GOOD TECH.</span>
              <strong>
                Great things
                <br />
                start here.
              </strong>
            </div>
            <div className="art-card-footer">
              <span>MADE FOR WHAT&apos;S NEXT</span>
              <span>✳</span>
            </div>
          </div>

          <div className="art-float art-float-top">
            <span className="art-float-icon">✳</span>
            <span>
              GOOD IDEAS
              <small>START SOMEWHERE</small>
            </span>
          </div>
          <div className="art-float art-float-bottom">
            <span className="art-check">✓</span>
            <span>
              YOU&apos;RE IN
              <small>THE RIGHT PLACE</small>
            </span>
          </div>
        </div>
      </main>

      <section className="welcome-note" id="welcome-note">
        <div>
          <span className="note-kicker">YOU&apos;RE HOME</span>
          <p>
            Make yourself at home.
            <span> We&apos;re glad you&apos;re here.</span>
          </p>
        </div>
        <a href="#top">
          Back to the welcome <span aria-hidden="true">↑</span>
        </a>
      </section>

      <footer className="welcome-footer">
        <span>© A+ Computers</span>
        <span>TECH FOR WHAT&apos;S NEXT</span>
      </footer>
    </div>
  );
}
