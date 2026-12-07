const catalogueSections = document.querySelectorAll('[data-catalogue]');
const projectDetails = [...document.querySelectorAll('.project-detail')];
const projectLinks = [...document.querySelectorAll('.project-link')];
const navigation = [...document.querySelectorAll('.site-header nav a')];
const languageLink = document.querySelector('.language-switch a');

let activeProject;

function updateView() {
  const target = document.getElementById(location.hash.slice(1));
  const nextProject = target?.closest('.project-detail');
  const previousProject = activeProject;
  activeProject = nextProject;

  catalogueSections.forEach(section => { section.hidden = Boolean(nextProject); });
  projectDetails.forEach(project => {
    project.toggleAttribute('data-active', project === nextProject);
    project.hidden = project !== nextProject;
  });

  const alternate = new URL(languageLink.href);
  alternate.hash = location.hash;
  languageLink.href = alternate.href;

  const currentSection = nextProject ? '#projects' : location.hash || '#projects';
  navigation.forEach(link => {
    if (link.hash === currentSection) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (nextProject && nextProject !== previousProject) {
    nextProject.scrollIntoView({ block: 'start' });
    nextProject.querySelector('h1').focus({ preventScroll: true });
  } else if (previousProject && !nextProject) {
    if (!target || target.id === 'projects') {
      const returnLink = projectLinks.find(link => link.hash === '#' + previousProject.id);
      returnLink.focus({ preventScroll: true });
      returnLink.scrollIntoView({ block: 'nearest' });
    } else {
      target.scrollIntoView({ block: 'start' });
    }
  }
}

window.addEventListener('hashchange', updateView);
updateView();
