
export const createTopBar = () => {
  const topBar = document.createElement("div");
  topBar.className = "top-bar";
  topBar.innerHTML = `
    <div class="container container-wide">
      <div class="top-bar-content">
        <div class="top-bar-left">
          <a href="#"><i class="fas fa-flag"></i> National Portal of India</a>
          <a href="#"><i class="fas fa-search"></i> Skip to main content</a>
        </div>
        <div class="top-bar-right">
          <a href="#"><i class="fas fa-sign-in-alt"></i> Login</a>
          <a href="#"><i class="fab fa-facebook"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
        </div>
      </div>
    </div>
  `;
  return topBar;
};

export const createHeader = () => {
  const header = document.createElement("header");
  header.className = "main-header";
  header.innerHTML = `
    <div class="container container-wide">
      <div class="header-content">
        <a href="/" class="logo">
           <div class="logo-text">Narcotics Control Bureau</div>
        </a>
        <nav class="main-nav">
          <a href="#home" class="nav-link active">HOME</a>
          <a href="#about" class="nav-link">ABOUT US</a>
          <a href="#manas" class="nav-link">MANAS</a>
          <a href="#contact" class="nav-link">CONTACT</a>
        </nav>
      </div>
    </div>
  `;
  return header;
};
