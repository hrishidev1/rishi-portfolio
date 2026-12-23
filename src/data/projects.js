// Public summaries only. Keep private implementation notes outside the client bundle.
export const projects = [
  {
    slug: 'happy-hearts',
    challenge:
      'A therapy centre brings together practitioners, administrators and families. My first task was to understand what each group needed from the project and where their priorities overlapped.',
    skills: ['Client discovery', 'Product design', 'Full-stack delivery'],
    takeaway:
      'I find that a useful design review starts with a concrete question. Can someone who works at the centre explain the design in their own words?',

    title: 'Happy Hearts',
    category: 'Healthcare',
    status: 'Delivered',
    subtitle: 'A digital home for a therapy centre',
    oneLiner:
      'I worked with the Happy Hearts team to build and launch a platform for their child therapy centre in Bengaluru.',
    contribution:
      'I spoke directly with the team, translated their priorities into a design and carried it through full-stack development and launch.',
    outcome:
      'I delivered the platform to the centre. It is one of the four client projects I’ve taken through launch with ZeroWait.',
    url: 'https://www.happyheartsclinic.com/',
    action: 'Public website',
  },
  {
    slug: 'medq',
    challenge:
      'A waiting patient wants to know when they’ll be seen. A clinic has to handle an unpredictable day. I wanted to explore how software could make the wait less uncertain for both.',
    skills: ['Product strategy', 'Interaction design', 'Engineering'],
    takeaway:
      'A clinic pilot needs to tell us more than how long a visit took. I also want to know whether patients felt informed and whether the product helped staff manage a busy day.',

    title: 'MedQ',
    category: 'Health technology',
    status: 'Pilot ready',
    subtitle: 'Outpatient queue management',
    oneLiner:
      'I built MedQ to help clinics manage the waiting room. Development is complete and we’re looking for clinics to join the first pilot.',
    contribution:
      'I worked across product design and full-stack engineering to make the experience approachable for both patients and care teams.',
    outcome:
      'The next step is to evaluate MedQ in a clinic. If you manage an outpatient practice in Bengaluru, I’d love to speak with you.',
    action: 'Discuss a pilot',
  },
  {
    slug: 'georisk-ai',
    challenge:
      'A prediction can look convincing on a map even when the underlying evidence is weak. My research made me curious about how to communicate that distinction outside an academic paper.',
    skills: ['Geospatial analysis', 'Applied AI', 'Product design'],
    takeaway:
      'The question I keep returning to is how to help someone decide which areas of a map deserve a closer look. That question guides both the research and the design.',

    title: 'GeoRisk AI',
    category: 'Geospatial AI',
    status: 'In development',
    subtitle: 'A workspace for terrain analysis',
    oneLiner:
      'I’m building GeoRisk AI to bring my satellite imagery research into an interactive environment for exploring terrain and environmental risk.',
    contribution:
      'This is my independent project. I work across geospatial engineering, applied AI and product design.',
    outcome:
      'The full platform is still in development. My focus is helping people interpret the results and understand the limits of a prediction.',
    url: 'https://georisk-ai-weld.vercel.app/',
    action: 'Project website',
  },
  {
    slug: 'juno',
    challenge:
      'Different schools use different language and have different priorities. The challenge was to make the product feel familiar across those settings.',
    skills: ['Requirements analysis', 'System design', 'Product engineering'],
    takeaway:
      'I learned to ask what a term means in each organisation before making it a permanent part of a design.',

    title: 'Juno',
    category: 'Education',
    status: 'Private project',
    subtitle: 'Software for schools and therapy centres',
    oneLiner: 'A software project for organisations that bring education and therapy together.',
    contribution:
      'I worked on product design, system architecture and full-stack development for the platform.',
    outcome:
      'The work gave me experience designing for organisations with different needs while keeping the product coherent.',
    action: 'Get in touch',
  },
  {
    slug: 'uncertainty-aware-segformer',
    challenge:
      'A wrong label can be especially hard to spot when a model is confident. We asked whether its uncertainty could help identify where a human should look more closely.',
    skills: ['Computer vision', 'Model evaluation', 'Scientific writing'],
    takeaway:
      'I want to study how uncertainty estimates hold up when lighting, terrain or image quality change. The longer-term goal is to make geospatial predictions easier to evaluate.',

    title: 'Uncertainty-Aware SegFormer',
    category: 'Research',
    status: 'Published',
    subtitle: 'IEEE conference paper · First author',
    oneLiner: 'How can a model tell us which parts of a satellite image are hardest to classify?',
    contribution:
      'I studied the relationship between segmentation errors and model uncertainty on the DeepGlobe Land Cover dataset.',
    outcome:
      'The model reached 65.81% mean intersection over union. We also found that high baseline uncertainty limited the separation of clean and corrupted images.',
    url: 'https://doi.org/10.1109/ICIET70550.2026.11712637',
    action: 'Read on IEEE',
  },
];
