
import {
  createTopBar,
  createHeader,
  createHeroSection,
  createDGMessageSection,
  createActionBoxes,
  createManasInfoSection,
  createFooter,
} from '../components/index.js';

export const buildHomePage = () => {
  const page = document.createElement('div');
  page.setAttribute('role', 'main');
  page.id = 'main-content';

  // Build page structure as per the design in the image
  page.appendChild(createTopBar());
  page.appendChild(createHeader());
  page.appendChild(createHeroSection());
  page.appendChild(createDGMessageSection());
  page.appendChild(createActionBoxes());
  page.appendChild(createManasInfoSection());
  page.appendChild(createFooter());

  return page;
};
