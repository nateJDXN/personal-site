---
layout: default
title: about
# bootstrap_icons: true   # turn back on with the skills section below
---

<div class="about-container">
  <!-- Screen 1 — intro: description and photo centered together; social links at the bottom middle -->
  <section class="about-intro">
    <div class="about-hero">
      <div class="about-description">
        <p class="about-lead">
           I'm a multidisciplinary software engineer passionate about building and securing systems that make a real impact today. 
        </p>
        <p>   
           With experience ranging from <span class="about-highlight">distributed systems research</span> to AI-powered <span class="about-highlight">public health communication platforms</span>, I excel at building systems that last. 

           I bring clarity, precision, and a collaborative spirit to <span class="about-highlight">every project</span> -- and I'm always learning. 
        </p>
        <p>
          I believe that the future worth fighting for is the one that includes all of us. 
        </p>
      </div>
      <aside class="about-profile">
        <figure class="about-frame">
          <img
            src="{{ 'assets/images/headshot-1080.webp' | relative_url }}"
            srcset="{{ 'assets/images/headshot-540.webp' | relative_url }} 540w, {{ 'assets/images/headshot-1080.webp' | relative_url }} 1080w"
            sizes="(max-width: 640px) min(420px, 100vw), (max-width: 968px) 300px, 540px"
            alt="Portrait of Nathan Dixon" class="about-photo" width="540" height="405" fetchpriority="high">
        </figure>
      </aside>
    </div>
    <div class="about-social">
      <a href="mailto:njdixon23@gmail.com" class="about-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-envelope" viewBox="0 0 16 16">
          <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>
      </svg></a>
      <a href="https://github.com/nateJDXN" class="about-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-github" viewBox="0 0 16 16">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
      </svg></a>
      <a href="https://www.linkedin.com/in/nat3dixon/" class="about-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-linkedin" viewBox="0 0 16 16">
          <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
      </svg></a>
      <a href="https://open.spotify.com/playlist/2PR8c7OuZXXdTg60WIlIe4?si=16dec30233364847&pt=f76fdcb97bb6222be991fd6dcdb60a20" class="about-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-spotify" viewBox="0 0 16 16">
          <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a.5.5 0 0 1-.686.165c-1.879-1.147-4.243-1.407-7.028-.77a.499.499 0 0 1-.222-.973c3.048-.696 5.662-.397 7.77.892a.5.5 0 0 1 .166.686m.979-2.178a.624.624 0 0 1-.858.205c-2.15-1.321-5.428-1.704-7.972-.932a.625.625 0 0 1-.362-1.194c2.905-.881 6.517-.454 8.986 1.063a.624.624 0 0 1 .206.858m.084-2.268C10.154 5.56 5.9 5.419 3.438 6.166a.748.748 0 1 1-.434-1.432c2.825-.857 7.523-.692 10.492 1.07a.747.747 0 1 1-.764 1.288"/>
      </svg></a>
    </div>
  </section>

  {% comment %}
  Skills section: held back from this release. To bring it back, delete this
  comment wrapper and turn bootstrap_icons back on in the front matter.
  Content lives in _data/skills.yml; styles are in _sass/about.scss.

  <!-- Screen 2 — skills: 3x2 grid, content lives in _data/skills.yml -->
  <section class="about-skills-page" aria-label="Skills">
    <div class="about-skills">
      {% for skill in site.data.skills %}
      <article class="about-skill">
        <i class="bi bi-{{ skill.icon }} about-skill-icon" aria-hidden="true"></i>
        <h2 class="about-skill-title">{{ skill.title }}</h2>
        <p class="about-skill-text">{{ skill.description }}</p>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endcomment %}
</div>
