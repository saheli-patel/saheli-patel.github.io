// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-tutoring-amp-mentoring",
          title: "Tutoring &amp; Mentoring",
          description: "One-on-one mentoring on passion projects for any grade, and tutoring in math, physics and engineering. All sessions are online.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/mentoring/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research in soft materials, fluid mechanics and robotics, and engineering work in aerospace, energy and manufacturing.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, research, publications and teaching.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-granular-jamming-actuators",
          title: 'Granular Jamming Actuators',
          description: "Modeling how soft actuators stiffen, yield and dissipate energy under vacuum.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_granular_jamming/";
            },},{id: "projects-valveless-pumping",
          title: 'Valveless Pumping',
          description: "Resonance-driven flow in compliant tubes, with applications in Fontan circulation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_valveless_pumping/";
            },},{id: "projects-passive-flow-control",
          title: 'Passive Flow Control',
          description: "Bistable hinges that reshape an airfoil as it approaches stall.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_flow_control/";
            },},{id: "projects-reconfigurable-metamaterials",
          title: 'Reconfigurable Metamaterials',
          description: "Transition waves that reshape a multistable surface after it has been made.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_transition_waves/";
            },},{id: "projects-responsive-valves-for-soft-robots",
          title: 'Responsive Valves for Soft Robots',
          description: "Modular valves that regulate airflow in response to light, water and mechanical force.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_responsive_valves/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/saheli-patel", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/saheli-patel", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=E7rTNaQAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
