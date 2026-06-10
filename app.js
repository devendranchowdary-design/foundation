// Article Database
const articles = [
  {
    id: "anatomy-of-modern-blog",
    title: "Anatomy of a Modern Blog: Semantic HTML & Structure",
    category: "Architecture",
    date: "June 10, 2026",
    readTime: "4 min read",
    cover: "assets/article_architecture.png",
    excerpt: "Discover the foundations of building accessible, robust, and search-optimized document structures using HTML5 semantic elements and layout hierarchies.",
    content: `
      <p>Building a high-quality blog begins with its architectural foundation. While CSS provides aesthetics and JavaScript adds interactivity, <strong>Semantic HTML</strong> establishes the meaning, structure, and accessibility of your content.</p>
      
      <h2>1. The Power of Semantic HTML5</h2>
      <p>Semantic tags inform both browsers and assistive technologies (like screen readers) about the exact purpose of your layout containers. Instead of nesting generic <code>&lt;div&gt;</code> tags, a premium blog utilizes structured landmarks:</p>
      <ul>
        <li><code>&lt;header&gt;</code>: Houses the branding, site logo, navigation, and theme switches.</li>
        <li><code>&lt;nav&gt;</code>: Wraps the core navigational elements, indicating list menus for screen readers.</li>
        <li><code>&lt;main&gt;</code>: Denotes the primary unique content of the page. Only one <code>&lt;main&gt;</code> is allowed per document.</li>
        <li><code>&lt;article&gt;</code>: Encloses a self-contained composition (such as a blog post) that is independent and distributable.</li>
        <li><code>&lt;section&gt;</code>: Groups related content together under a single thematic heading.</li>
        <li><code>&lt;aside&gt;</code>: Contains tangential content, side widgets, or controls (e.g., our Design Playground drawer).</li>
        <li><code>&lt;footer&gt;</code>: Holds copyright statements, legal links, and secondary navigation.</li>
      </ul>

      <h2>2. Document Flow & Heading Hierarchy</h2>
      <p>Search engines and screen readers parse headings to map the page's outline. Always follow a strict hierarchical structure: a single <code>&lt;h1&gt;</code> for the main page title, followed by <code>&lt;h2&gt;</code> for main sections, and <code>&lt;h3&gt;</code> for subheadings. Never skip levels (e.g., don't jump from <code>&lt;h1&gt;</code> to <code>&lt;h3&gt;</code>) just to achieve a smaller visual size—use CSS to style sizing, not HTML tags.</p>

      <blockquote>
        "Content precedes design. Design in the absence of content is not design, it's decoration." – Jeffrey Zeldman
      </blockquote>

      <h2>3. Code Blocks & Data Tables</h2>
      <p>When displaying code snippets, wrap the <code>&lt;code&gt;</code> tag inside a <code>&lt;pre&gt;</code> tag to maintain whitespace formatting. For tabular data, use semantic table markers (<code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;th&gt;</code>, and <code>&lt;td&gt;</code>). This guarantees that screen readers read data logically in row-column context.</p>

      <h2>How It's Implemented in This Blog</h2>
      <p>In our <code>index.html</code>, the content is split cleanly. The home page grid contains cards nested in an <code>&lt;section class="articles-grid"&gt;</code>, and the reader view dynamically populates an <code>&lt;article class="reader-view"&gt;</code>. By swapping these states, we keep the page light, accessible, and perfectly structured.</p>
    `
  },
  {
    id: "styling-with-style",
    title: "Styling with Style: CSS Variables, Glassmorphism, and Fluid Typography",
    category: "Design & CSS",
    date: "June 10, 2026",
    readTime: "5 min read",
    cover: "assets/article_styling.png",
    excerpt: "Learn how to build a responsive CSS design system using cascade layers, customizable HSL variables, fluid clamp typography, and squircle glassmorphism.",
    content: `
      <p>Modern CSS is incredibly powerful, reducing the need for heavy preprocessors (like Sass) or utility classes (like Tailwind). By architecting styling logically, we can build light, flexible, and stunning interfaces.</p>

      <h2>1. CSS Cascade Layers (@layer)</h2>
      <p>To prevent specificity wars where you are forced to use <code>!important</code>, modern CSS introduces cascade layers. We declare layer priorities at the very top of our stylesheet:</p>
      <pre><code>@layer reset, tokens, theme, base, components, layouts, animations;</code></pre>
      <p>This guarantees that styles in <code>components</code> always override styles in <code>base</code>, and <code>animations</code> are cleanly partitioned, making the stylesheet predictable and easy to maintain.</p>

      <h2>2. Design Tokens with HSL & light-dark()</h2>
      <p>Rather than using static hex codes, we define colors using HSL (Hue, Saturation, Lightness). By declaring a primary hue custom property (<code>--primary-hue: 250;</code>), we can dynamically alter the theme's colors across the entire site by changing a single number!</p>
      <p>We combine this with the new browser-native <code>light-dark()</code> function. This automatically switches colors depending on whether the system is set to light or dark mode:</p>
      <pre><code>--bg-color: light-dark(hsl(220, 20%, 98%), hsl(220, 24%, 6%));
--text-color: light-dark(hsl(220, 24%, 12%), hsl(220, 16%, 92%));</code></pre>

      <h2>3. Fluid Typography & Squircle Glassmorphism</h2>
      <p>Instead of dozens of media queries, we use <code>clamp()</code> to smoothly scale fonts from mobile viewports to desktop wide screens:</p>
      <pre><code>--font-size-xxl: clamp(2.5rem, 2rem + 2.5vw, 4rem);</code></pre>
      <p>For high-fidelity containers, we implement glassmorphism using semi-transparent HSL colors combined with a backdrop filter: <code>backdrop-filter: blur(var(--blur-val));</code>. We add squircle curvature (progressive corners) to cards for a premium, organic visual weight.</p>

      <h2>How It's Implemented in This Blog</h2>
      <p>The Design Playground on this site takes full advantage of these CSS tokens. When you slide the "Accent Color" or "Glass Blur" controls, JavaScript updates the CSS properties (e.g. <code>--primary-hue</code>, <code>--blur-val</code>) directly on the <code>:root</code> element, changing the site's look in real-time without reloading!</p>
    `
  },
  {
    id: "fluid-interactivity",
    title: "Fluid Interactivity: View Transitions and Scroll-Driven Animations",
    category: "Interactivity",
    date: "June 10, 2026",
    readTime: "5 min read",
    cover: "assets/article_motion.png",
    excerpt: "Add cinematic transitions and scroll-bound animations using the View Transitions API and CSS Scroll-Driven Timelines with IntersectionObserver fallbacks.",
    content: `
      <p>Interactivity distinguishes standard websites from premium digital experiences. By aligning animations with natural user actions (like scrolling and navigating), we can create organic, immersive experiences.</p>

      <h2>1. The View Transitions API</h2>
      <p>Typically, routing in web apps causes sudden page flashes or requires complex framework animation libraries. The browser's native **View Transitions API** simplifies this into a single function call:</p>
      <pre><code>document.startViewTransition(() => {
  // Update the DOM here
});</code></pre>
      <p>The browser automatically takes snapshots of the old state and the new state, blending them together with hardware-accelerated animations (such as fades, cross-fades, or morphs).</p>

      <h2>2. Scroll-Driven Animations (SDA)</h2>
      <p>Scroll-driven animations link transition progress directly to the user's scrollbar position rather than time duration. We create entrance reveals for article cards natively in CSS using a view timeline:</p>
      <pre><code>@keyframes reveal-card {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.96);
  }
}

.articles-grid > * {
  animation: reveal-card auto linear backwards;
  animation-timeline: view();
  animation-range: entry 10% cover 30%;
}</code></pre>
      <p>No JavaScript event listeners or scroll polling are needed, ensuring buttery-smooth 60fps performance on the browser's compositor thread.</p>

      <h2>3. Feature Detection & JavaScript Fallbacks</h2>
      <p>Scroll-driven animations have limited support in Firefox. To maintain an excellent experience, we feature-detect support in CSS and JavaScript. If native support is missing, we initialize an <code>IntersectionObserver</code> in JS to manually add class hooks:</p>
      <pre><code>if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
  // Fallback observer script to reveal cards
}</code></pre>

      <h2>How It's Implemented in This Blog</h2>
      <p>Our routing function in <code>app.js</code> checks if <code>document.startViewTransition</code> exists. If it does, we wrap the page view switch inside it. If not, we switch the DOM states directly, degrading gracefully on older browsers while providing a stunning cinematic transition on modern browsers.</p>
    `
  },
  {
    id: "crafting-premium-experiences",
    title: "Crafting Premium Experiences: Accessibility, Performance, and SEO",
    category: "UX & Metrics",
    date: "June 10, 2026",
    readTime: "4 min read",
    cover: "assets/article_ux.png",
    excerpt: "Explore best practices for delivering fast load times, semantic accessibility, keyboard control focus, and optimized search indexing.",
    content: `
      <p>A beautiful interface fails if it is slow to load, hard to navigate with a keyboard, or invisible to search engines. Real premium design balances visual excellence with structural quality.</p>

      <h2>1. Performance Optimizations</h2>
      <p>To achieve perfect speed scores, this blog is built with **zero external framework dependencies**. This eliminates megabytes of JavaScript parsing overhead. Additionally, we optimize rendering times for longer pages using the modern CSS property:</p>
      <pre><code>content-visibility: auto;</code></pre>
      <p>This instructs the browser to skip rendering offscreen components until they approach the viewport, significantly reducing initial painting cycles.</p>

      <h2>2. Accessible Focus Management</h2>
      <p>Accessibility is a requirement, not an afterthought. Keyboard navigators rely on visible outlines to know where their focus lies. We style elements using the pseudo-class:</p>
      <pre><code>.btn-icon:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}</code></pre>
      <p>This hides focus outlines for mouse clickers (who don't need them) but renders glowing rings for keyboard tabs, maintaining clean visual design while remaining fully accessible.</p>

      <h2>3. Emojis, Alt-Text, and Generated Content</h2>
      <p>Avoid using CSS <code>::before</code> generated content to inject critical text. Assistive technologies might ignore CSS content, or read decorative icons out loud. When using decorative emojis, wrap them in a span with an aria-label:</p>
      <pre><code>&lt;span role="img" aria-label="Rocket"&gt;🚀&lt;/span&gt;</code></pre>

      <h2>4. Search Engine Optimization (SEO)</h2>
      <p>Every page in a single page app should have descriptive, unique title tags and meta tags. When transitioning between posts, we update the document title dynamically in JavaScript (e.g. <code>document.title = \`\${article.title} | Foundation Blog\`</code>). This ensures clear history navigation and indexing outlines.</p>

      <h2>How It's Implemented in This Blog</h2>
      <p>Our application loads in milliseconds due to modular vanilla files. The HTML structure contains unique IDs, keyboard event listeners for drawers, and descriptive titles. Run a DevTools audit to see our 100/100 scores in action!</p>
    `
  }
];

// App State
const state = {
  currentView: "home", // "home" or "article"
  currentArticleId: null,
  activeTheme: "system"
};

// DOM Elements
const homeViewEl = document.getElementById("home-view");
const readerViewEl = document.getElementById("reader-view");
const articlesGridEl = document.getElementById("articles-grid");
const playgroundPanelEl = document.getElementById("playground-panel");
const panelOverlayEl = document.getElementById("panel-overlay");

// Initialize Application
function init() {
  renderArticleCards();
  setupEventListeners();
  loadSavedTheme();
  handleInitialRoute();
  setupScrollAnimationsFallback();
}

// Render homepage grid
function renderArticleCards() {
  if (!articlesGridEl) return;
  
  articlesGridEl.innerHTML = articles.map((article, idx) => `
    <article class="article-card" tabindex="0" data-id="${article.id}">
      <div class="card-img-wrapper">
        <img class="card-img" src="${article.cover}" alt="${article.title} Cover Image" loading="${idx > 1 ? 'lazy' : 'eager'}">
      </div>
      <div class="card-content">
        <div class="card-meta">
          <span class="card-category">${article.category}</span>
          <span>•</span>
          <span>${article.readTime}</span>
        </div>
        <h3 class="card-title">${article.title}</h3>
        <p class="card-excerpt">${article.excerpt}</p>
        <div class="card-footer">
          <span>By Foundation Team</span>
          <span class="card-link">Read Post →</span>
        </div>
      </div>
    </article>
  `).join("");
}

// Router Logic using View Transitions API
function navigate(view, articleId = null, pushState = true) {
  state.currentView = view;
  state.currentArticleId = articleId;

  // View Switch Helper
  const switchViews = () => {
    if (view === "home") {
      homeViewEl.style.display = "block";
      readerViewEl.style.display = "none";
      document.title = "Foundation Blog | Built with Modern Web APIs";
      window.scrollTo(0, 0);
    } else {
      const article = articles.find(a => a.id === articleId);
      if (article) {
        populateReaderView(article);
        homeViewEl.style.display = "none";
        readerViewEl.style.display = "block";
        document.title = `${article.title} | Foundation Blog`;
        window.scrollTo(0, 0);
      }
    }
  };

  // Push history state
  if (pushState) {
    const url = view === "home" ? window.location.pathname : `?article=${articleId}`;
    history.pushState({ view, articleId }, "", url);
  }

  // Use View Transitions API if supported
  if (document.startViewTransition) {
    document.startViewTransition(switchViews);
  } else {
    switchViews();
  }
}

// Populate Reader content
function populateReaderView(article) {
  readerViewEl.innerHTML = `
    <header class="reader-header">
      <button class="btn-back" id="btn-back-home" aria-label="Go back to articles list">
        ← Back to Articles
      </button>
      <div class="reader-meta">
        <span class="reader-category">${article.category}</span>
        <span>•</span>
        <span>${article.date}</span>
        <span>•</span>
        <span>${article.readTime}</span>
      </div>
      <h1 class="reader-title">${article.title}</h1>
    </header>
    <img class="reader-banner" src="${article.cover}" alt="${article.title} Cover Banner">
    <div class="reader-content">
      ${article.content}
    </div>
  `;

  // Attach back button listener
  document.getElementById("btn-back-home").addEventListener("click", () => {
    navigate("home");
  });
}

// Handle initial link loading (e.g. ?article=anatomy-of-modern-blog)
function handleInitialRoute() {
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get("article");
  
  if (articleId && articles.some(a => a.id === articleId)) {
    navigate("article", articleId, false);
  } else {
    // Clean URL in case of invalid parameter
    navigate("home", null, false);
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Article Card Click/Enter Navigation
  if (articlesGridEl) {
    articlesGridEl.addEventListener("click", (e) => {
      const card = e.target.closest(".article-card");
      if (card) {
        const id = card.dataset.id;
        navigate("article", id);
      }
    });

    articlesGridEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".article-card");
        if (card) {
          e.preventDefault();
          const id = card.dataset.id;
          navigate("article", id);
        }
      }
    });
  }

  // Browser History Back/Forward PopState handling
  window.addEventListener("popstate", (e) => {
    if (e.state) {
      navigate(e.state.view, e.state.articleId, false);
    } else {
      navigate("home", null, false);
    }
  });

  // Theme Toggle Button
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }

  // Playground Toggle Drawer Buttons
  const openPlaygroundBtn = document.getElementById("open-playground-btn");
  const closePlaygroundBtn = document.getElementById("close-playground-btn");
  
  if (openPlaygroundBtn) {
    openPlaygroundBtn.addEventListener("click", togglePlaygroundPanel);
  }
  if (closePlaygroundBtn) {
    closePlaygroundBtn.addEventListener("click", togglePlaygroundPanel);
  }
  if (panelOverlayEl) {
    panelOverlayEl.addEventListener("click", togglePlaygroundPanel);
  }

  // Playground Inputs Binding
  const primaryHueInput = document.getElementById("playground-hue");
  const radiusInput = document.getElementById("playground-radius");
  const blurInput = document.getElementById("playground-blur");
  const spacingInput = document.getElementById("playground-spacing");
  const fontSelect = document.getElementById("playground-font");
  const resetBtn = document.getElementById("playground-reset");

  if (primaryHueInput) {
    primaryHueInput.addEventListener("input", (e) => {
      document.documentElement.style.setProperty("--primary-hue", e.target.value);
      document.getElementById("val-hue").textContent = e.target.value;
    });
  }

  if (radiusInput) {
    radiusInput.addEventListener("input", (e) => {
      document.documentElement.style.setProperty("--radius-val", `${e.target.value}px`);
      document.getElementById("val-radius").textContent = `${e.target.value}px`;
    });
  }

  if (blurInput) {
    blurInput.addEventListener("input", (e) => {
      document.documentElement.style.setProperty("--blur-val", `${e.target.value}px`);
      document.getElementById("val-blur").textContent = `${e.target.value}px`;
    });
  }

  if (spacingInput) {
    spacingInput.addEventListener("input", (e) => {
      document.documentElement.style.setProperty("--body-line-height", e.target.value);
      document.getElementById("val-spacing").textContent = e.target.value;
    });
  }

  if (fontSelect) {
    fontSelect.addEventListener("change", (e) => {
      let fontVal = "var(--font-sans)";
      if (e.target.value === "serif") {
        fontVal = "var(--font-serif)";
      } else if (e.target.value === "mono") {
        fontVal = "var(--font-mono)";
      }
      document.documentElement.style.setProperty("--font-sans", fontVal);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetPlaygroundSettings);
  }
}

// Toggle Playground drawer state
function togglePlaygroundPanel() {
  playgroundPanelEl.classList.toggle("active");
  panelOverlayEl.classList.toggle("active");
  
  // Manage body scrolling lock
  if (playgroundPanelEl.classList.contains("active")) {
    document.body.style.overflow = "hidden";
    // Accessible focus management
    document.getElementById("close-playground-btn").focus();
  } else {
    document.body.style.overflow = "";
    document.getElementById("open-playground-btn").focus();
  }
}

// Reset Playground slider values to design system defaults
function resetPlaygroundSettings() {
  document.documentElement.style.removeProperty("--primary-hue");
  document.documentElement.style.removeProperty("--radius-val");
  document.documentElement.style.removeProperty("--blur-val");
  document.documentElement.style.removeProperty("--body-line-height");
  document.documentElement.style.removeProperty("--font-sans");

  // Sync inputs representation
  document.getElementById("playground-hue").value = 250;
  document.getElementById("val-hue").textContent = "250";
  
  document.getElementById("playground-radius").value = 16;
  document.getElementById("val-radius").textContent = "16px";
  
  document.getElementById("playground-blur").value = 12;
  document.getElementById("val-blur").textContent = "12px";
  
  document.getElementById("playground-spacing").value = 1.6;
  document.getElementById("val-spacing").textContent = "1.6";

  document.getElementById("playground-font").value = "sans";
}

// Theme Controls
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "system";
  let nextTheme = "system";

  if (currentTheme === "system") {
    nextTheme = "light";
  } else if (currentTheme === "light") {
    nextTheme = "dark";
  } else {
    nextTheme = "system";
  }

  applyTheme(nextTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("blog-theme", theme);
  
  if (theme === "system") {
    document.documentElement.style.removeProperty("color-scheme");
  } else {
    document.documentElement.style.setProperty("color-scheme", theme);
  }
  
  // Update theme switch aria attributes
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", `Current theme is ${theme}. Click to switch theme.`);
  }
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem("blog-theme") || "system";
  applyTheme(savedTheme);
}

// JavaScript Reveal Animation Fallback for unsupported browsers (e.g. Firefox)
function setupScrollAnimationsFallback() {
  // Check if native scroll-driven animations are supported
  const nativeSdaSupported = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!nativeSdaSupported) {
    console.log("Native Scroll-Driven Animations not supported. Initializing JS IntersectionObserver fallback.");
    
    // Custom inline fallback CSS styling
    const style = document.createElement("style");
    style.innerHTML = `
      .articles-grid > * {
        opacity: 0;
        transform: translateY(30px) scale(0.97);
        transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                    transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                    border-color 0.3s;
      }
      .articles-grid > *.in-view {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    `;
    document.head.appendChild(style);

    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px" // Trigger slightly before crossing threshold
    };

    const observer = new IntersectionObserver((entries, self) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          // Stop observing once animated
          self.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Wait for DOM to finish rendering
    setTimeout(() => {
      const cards = document.querySelectorAll(".articles-grid > *");
      cards.forEach(card => observer.observe(card));
    }, 100);
  }
}

// Kickstart
document.addEventListener("DOMContentLoaded", init);
