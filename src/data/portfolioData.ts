import { Project, Service, ProcessStep, Testimonial, Skill, FAQItem, Statistic } from '../types';

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'fintech-nexus',
    title: 'UI/UX Design',
    client: 'Nexus Global Technologies',
    category: 'UI/UX Design',
    year: '2025',
    shortDescription: 'Complete UI/UX design and interactive design system for a high-volume financial analytics platform, enhancing visual hierarchy and user workflow efficiency by 64%.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783943460/25332547_web_pages_presentation_mock_up_05fghjk_mcertd.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783943460/25332547_web_pages_presentation_mock_up_05fghjk_mcertd.png',
    technologies: ['Figma', 'React', 'Design System', 'Data Viz', 'Tailwind CSS', 'Framer'],
    liveUrl: 'https://example.com/nexus',
    stats: [
      { label: 'Conversion Lift', value: '+184%' },
      { label: 'Time on Task', value: '-42%' },
      { label: 'System Adoption', value: '98%' }
    ],
    caseStudy: {
      overview: 'Nexus Wealth suffered from complex legacy workflows and high task friction. We executed a complete end-to-end UI/UX Design overhaul.',
      challenge: 'Users reported taking up to 14 clicks to complete portfolio rebalancing operations. The interface lacked dark mode optimization and real-time visual hierarchy.',
      solution: 'Designed a unified dark-mode workspace with customizable widget layouts, keyboard shortcut navigation, micro-interactions for trade execution, and automated AI summary cards.',
      researchFindings: [
        '88% of institutional traders requested dark mode with low eye strain.',
        'Core friction occurred during complex multi-asset breakdown views.',
        'Users preferred floating context panels over full page navigation switches.'
      ],
      keyFeatures: [
        'Real-time Canvas Data Visualizer with WebGL acceleration.',
        'Modular Glassmorphic Drag-and-Drop Dashboard widgets.',
        'Instant AI Portfolio Rebalancing Assistant drawer.'
      ],
      results: [
        { metric: '+184%', description: 'Increase in trial-to-paid conversion rate within 60 days.' },
        { metric: '4.9 / 5.0', description: 'User satisfaction score post-redesign across 12,000 active users.' },
        { metric: '-42%', description: 'Reduction in average task completion time for complex transactions.' }
      ],
      testimonial: {
        quote: 'Ayomide completely transformed our core platform. What used to take 10 minutes now happens seamlessly in seconds. Our enterprise clients are thrilled.',
        author: 'Marcus Vance',
        role: 'VP of Product, Nexus Global'
      }
    }
  },
  {
    id: 'lumina-ecommerce',
    title: 'Website Redesign',
    client: 'Lumina Maison Paris',
    category: 'Website Redesign',
    year: '2025',
    shortDescription: 'High-impact website redesign transforming a luxury digital storefront into a sleek, immersive shopping experience that boosted online checkouts by 128%.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941525/hjbujjkvbhjd_vnhjb_n_jbddjbuiodb_8_ko_pdc_pcj_dkvqqt.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941525/hjbujjkvbhjd_vnhjb_n_jbddjbuiodb_8_ko_pdc_pcj_dkvqqt.png',
    technologies: ['Figma', 'Webflow', 'Three.js', 'UI/UX', 'E-Commerce', 'GSAP'],
    liveUrl: 'https://example.com/lumina',
    stats: [
      { label: 'Revenue Growth', value: '+128%' },
      { label: 'Bounce Rate', value: '-35%' },
      { label: 'Avg Order Value', value: '$1,450' }
    ],
    caseStudy: {
      overview: 'Lumina required a web presence that matched their haute couture offline boutiques. We redesigned their digital storefront from a static grid to a fluid visual story.',
      challenge: 'Previous site suffered high bounce rates on mobile, confusing cart drawers, and generic photography layouts that diluted brand prestige.',
      solution: 'Created custom interactive 360 garment inspection views, smooth scroll transitions, editorial typography, and seamless express Apple Pay checkout.',
      researchFindings: [
        'Luxury buyers expect tactile visual feedback and minimal clutter.',
        'Mobile web accounts for 74% of initial discovery traffic.',
        'Slow image loading immediately killed luxury brand trust.'
      ],
      keyFeatures: [
        'Fluid image parallax with editorial typography grids.',
        '3D Fabric Inspection modal with lighting simulation.',
        'One-tap VIP Appointment booking & private concierge chat.'
      ],
      results: [
        { metric: '+128%', description: 'Increase in total e-commerce monthly revenue.' },
        { metric: '-35%', description: 'Decrease in homepage bounce rate across mobile browsers.' },
        { metric: '3.4x', description: 'Higher engagement time on interactive product detail pages.' }
      ],
      testimonial: {
        quote: 'Ayomide brought Paris fashion runway magic straight into the browser. The aesthetic precision and smoothness are unmatched.',
        author: 'Elena Rostova',
        role: 'Creative Director, Lumina Paris'
      }
    }
  },
  {
    id: 'aether-health',
    title: 'Website Design',
    client: 'Aether Health Tech',
    category: 'Website Design',
    year: '2025',
    shortDescription: 'Custom luxury website design engineered with intuitive patient navigation, warm minimalist aesthetics, and real-time appointment booking funnels.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941393/25332541_website_showcase_mock_up_02rdyyu_s6jj1n.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941393/25332541_website_showcase_mock_up_02rdyyu_s6jj1n.png',
    technologies: ['Figma', 'iOS Guidelines', 'Prototyping', 'Design System', 'User Testing'],
    liveUrl: 'https://example.com/aether',
    stats: [
      { label: 'Active Users', value: '250K+' },
      { label: 'App Store Rating', value: '4.9 ★' },
      { label: 'Consult Booking', value: '+210%' }
    ],
    caseStudy: {
      overview: 'Aether Health needed a modern web presence connecting patients with specialists. We crafted a custom website design that instills trust and clarity.',
      challenge: 'Healthcare web experiences often feel clinical, cold, and intimidating. Elderly patients struggled with dense medical jargon and multi-step forms.',
      solution: 'Humanized health metrics with warm visual cards, clear status micro-copy, biometric search guidance, and a 2-tap video consultation launcher.',
      researchFindings: [
        'Large accessible touch targets and 18px+ base font size increased usability by 76% for seniors.',
        'Color-coded stress meters helped users take timely breaks.',
        'Instant prescription renewal flows reduced call center inquiries by half.'
      ],
      keyFeatures: [
        'Live Biometric Waveform visualizer with haptic feedback cues.',
        '2-Tap Urgent Care launcher with integrated map tracking.',
        'HIPAA-compliant encrypted chat and lab report drawer.'
      ],
      results: [
        { metric: '4.9 ★', description: 'Average rating across 18,000 App Store & Play Store reviews.' },
        { metric: '+210%', description: 'Increase in scheduled video consultations within 3 months.' },
        { metric: '-68%', description: 'Reduction in appointment drop-offs due to simplified onboarding.' }
      ],
      testimonial: {
        quote: 'Ayomide solved a massive UX puzzle in digital health. Our app is now praised by both medical professionals and patients daily.',
        author: 'Dr. Aris Thorne',
        role: 'Chief Medical Officer, Aether Health'
      }
    }
  },
  {
    id: 'synapse-ai',
    title: 'UI/UX Design',
    client: 'Synapse AI Inc.',
    category: 'UI/UX Design',
    year: '2024',
    shortDescription: 'SaaS product and UI/UX interface design connecting complex node-based creative tools with seamless user flows, contextual toolbars, and collaborative workspaces.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941645/25332547_web_pages_presentation_mock_up_05yudfufd_a2rfpu.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941645/25332547_web_pages_presentation_mock_up_05yudfufd_a2rfpu.png',
    technologies: ['Figma', 'Node Canvas', 'Design Systems', 'Tailwind', 'React', 'Motion'],
    liveUrl: 'https://example.com/synapse',
    stats: [
      { label: 'Daily Creators', value: '85K' },
      { label: 'Workflow Speed', value: '3.5x' },
      { label: 'NPS Score', value: '+72' }
    ],
    caseStudy: {
      overview: 'Synapse Studio needed an intuitive UI/UX design canvas that didn’t overwhelm creators with technical dials while offering deep nodal customization.',
      challenge: 'Balancing complex parameter dials (temperature, seed, guidance scale) with a clean creative flow.',
      solution: 'Created contextual floating toolbars, node connections with glass routing wires, and intelligent preset cards.',
      researchFindings: [
        'Designers wanted infinite spatial workspace over tabbed menus.',
        'Keyboard shortcuts were essential for professional workflows.',
        'Real-time prompt preview thumbnail speeds up iteration.'
      ],
      keyFeatures: [
        'Node-based generative pipeline canvas with auto-layout.',
        'Contextual glass inspector panel with parameter quick-scrub.',
        'Multi-user live cursor collaboration and branch version control.'
      ],
      results: [
        { metric: '3.5x', description: 'Faster prompt-to-final-asset creation cycle.' },
        { metric: '+72', description: 'Net Promoter Score achieved post public beta redesign.' },
        { metric: '$4.2M', description: 'Series A funding secured following prototype demonstration.' }
      ],
      testimonial: {
        quote: 'Ayomide built the UI/UX foundation that enabled us to raise our Series A. The node canvas layout is widely praised as best-in-class.',
        author: 'Kaitlyn Zheng',
        role: 'Co-Founder & CEO, Synapse AI'
      }
    }
  },
  {
    id: 'pulse-design-system',
    title: 'Design System',
    client: 'Horizon Media Group',
    category: 'Design System',
    year: '2024',
    shortDescription: 'Scalable tokenized design system and component architecture powering multi-platform web portals, reducing design debt and developer handoff times by 55%.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941472/25332541_website_showcase_mock_up_021_gwcrjf.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941472/25332541_website_showcase_mock_up_021_gwcrjf.png',
    technologies: ['Figma Tokens', 'Storybook', 'React', 'WCAG AA', 'Design Tokens'],
    liveUrl: 'https://example.com/pulse',
    stats: [
      { label: 'Portals Powered', value: '14' },
      { label: 'Handoff Speed', value: '+55%' },
      { label: 'WCAG Compliance', value: '100%' }
    ],
    caseStudy: {
      overview: 'Horizon Media operated 14 distinct publication websites with inconsistent components. We architected a unified enterprise Design System.',
      challenge: 'Lack of single source of truth across 40+ designers and 120+ engineers.',
      solution: 'Architected a multi-brand token system in Figma & code, complete with automated token synchronization, dark mode support, and interactive docs.',
      researchFindings: [
        'Unified color and typography tokens reduced CSS bundle size by 40%.',
        'Built-in accessibility contrast guards prevented non-compliant UI deploys.'
      ],
      keyFeatures: [
        'Tokenized design architecture mapping to React Tailwind variables.',
        'Interactive component playground with accessibility checkers.',
        'Figma plugin for automated token sync directly into code repositories.'
      ],
      results: [
        { metric: '+55%', description: 'Faster product feature delivery cycle across engineering teams.' },
        { metric: '100%', description: 'WCAG 2.1 AA accessibility compliance across all digital properties.' },
        { metric: '0', description: 'Brand discrepancy issues reported post implementation.' }
      ],
      testimonial: {
        quote: 'Pulse saved us hundreds of design hours. Ayomide’s systematic thinking transformed how our 160-person product team operates.',
        author: 'David Chen',
        role: 'Chief Technology Officer, Horizon Media'
      }
    }
  },
  {
    id: 'aura-design-system',
    title: 'Design System',
    client: 'Aura Tech Solutions',
    category: 'Design System',
    year: '2025',
    shortDescription: 'Comprehensive enterprise design system featuring accessible UI components, design token automation, dark/light theme tokens, and unified cross-platform guidelines.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941611/vy_vyiv_yiv_uv_fuyv_iuf_yvprfl.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783941611/vy_vyiv_yiv_uv_fuyv_iuf_yvprfl.png',
    technologies: ['Figma Tokens', 'React', 'Storybook', 'Tailwind', 'Design Tokens'],
    liveUrl: 'https://example.com/aura-ui',
    stats: [
      { label: 'Components', value: '180+' },
      { label: 'Design Velocity', value: '2.8x' },
      { label: 'Accessibility', value: '100%' }
    ],
    caseStudy: {
      overview: 'Aura Tech needed a unified design language to align 8 product lines across web and desktop platforms. We engineered a scalable Design System.',
      challenge: 'Fragmented UI elements and inconsistent interaction states slowing down release cycles.',
      solution: 'Created an accessible, token-driven component architecture with automated Figma-to-code syncing.',
      researchFindings: [
        'Standardized component tokens cut UI development time by nearly 60%.',
        'Unified interaction patterns improved user task completion across products.'
      ],
      keyFeatures: [
        '180+ accessible UI components with full dark & light mode support.',
        'Design token pipeline connecting Figma styles directly to Tailwind CSS.',
        'Interactive Storybook documentation with live code playground.'
      ],
      results: [
        { metric: '2.8x', description: 'Increase in product design and feature engineering velocity.' },
        { metric: '100%', description: 'WCAG 2.1 AA accessibility compliance across all components.' },
        { metric: '-60%', description: 'Reduction in design QA revision cycles.' }
      ],
      testimonial: {
        quote: 'Ayomide delivered a world-class design system that transformed our development workflow from day one.',
        author: 'Elena Rostova',
        role: 'Head of Product, Aura Tech Solutions'
      }
    }
  },
  {
    id: 'velox-logistics',
    title: 'Website Redesign',
    client: 'Velox Autonomous Systems',
    category: 'Website Redesign',
    year: '2024',
    shortDescription: 'Strategic web platform redesign diagnosing user drop-offs and modernizing B2B brand presentation to deliver a 310% increase in enterprise demo requests.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783943507/25332541_website_showcase_mock_up_0268c_mpgz0n.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783943507/25332541_website_showcase_mock_up_0268c_mpgz0n.png',
    technologies: ['Figma', 'Webflow', 'Interactive Map', 'UX Copywriting', 'Redesign'],
    liveUrl: 'https://example.com/velox',
    stats: [
      { label: 'Demo Requests', value: '+310%' },
      { label: 'Load Time', value: '0.8s' },
      { label: 'Enterprise Deals', value: '+$18M' }
    ],
    caseStudy: {
      overview: 'Velox needed a web platform that conveyed reliability, technological leadership, and instant value. We led a complete Website Redesign.',
      challenge: 'Legacy site was cluttered with heavy technical jargon and lacked interactive proof of freight coverage.',
      solution: 'Designed an interactive route calculator, live fleet tracking preview, high-impact dark aesthetics, and direct sales quote flows.',
      researchFindings: [
        'Enterprise buyers want interactive ROI calculators before scheduling calls.',
        '3D fleet motion visuals increased stay duration by 210%.'
      ],
      keyFeatures: [
        'Interactive Route Cost & Carbon Saving Calculator.',
        'Real-time Autonomous Fleet Map tracking simulation.',
        'One-click RFP proposal submission drawer.'
      ],
      results: [
        { metric: '+310%', description: 'Increase in qualified enterprise demo booking inquiries.' },
        { metric: '0.8s', description: 'Lighthouse PageSpeed score load time achievement.' },
        { metric: '$18M+', description: 'In new sales pipeline closed directly through web redesign landing flows.' }
      ],
      testimonial: {
        quote: 'Our redesign by Ayomide gave us instant enterprise credibility. Prospects enter our calls already sold on our product quality.',
        author: 'Siddharth Rao',
        role: 'Head of Growth, Velox Systems'
      }
    }
  },
  {
    id: 'website-design-apex',
    title: 'Website Design',
    client: 'Apex Architectural Studio',
    category: 'Website Design',
    year: '2025',
    shortDescription: 'Custom luxury website design crafted with spatial grid layouts, interactive project portfolios, and responsive editorial typography.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405612/vycdiwbhns_jyyzia.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405612/vycdiwbhns_jyyzia.png',
    technologies: ['Figma', 'Webflow', 'Grid System', 'Typography', 'Motion'],
    liveUrl: 'https://example.com/apex-design',
    stats: [
      { label: 'Portfolio Enquiries', value: '+190%' },
      { label: 'Time Spent', value: '4m 12s' },
      { label: 'Client Satisfaction', value: '4.9/5.0' }
    ],
    caseStudy: {
      overview: 'Apex Studio requested a high-end, custom website design to showcase their global architectural portfolio with elegance and clarity.',
      challenge: 'Previous web presence failed to convey scale and detail, resulting in lost high-ticket client inquiries.',
      solution: 'Created an editorial grid layout featuring full-bleed visual showcases, smooth hover reveals, and an intuitive project filter.',
      researchFindings: [
        'Luxury clientele prefer minimal UI chrome and high-contrast photography.',
        'Fast video and image previews significantly increase engagement time.'
      ],
      keyFeatures: [
        'Full-screen spatial gallery with fluid thumbnail transitions.',
        'Interactive architectural project filter by region and building type.',
        'Direct consultation booking integration with instant quote request drawer.'
      ],
      results: [
        { metric: '+190%', description: 'Increase in qualified client inquiries within 45 days of launch.' },
        { metric: '4m 12s', description: 'Average user session duration on portfolio project pages.' },
        { metric: '100%', description: 'Responsive design perfection across desktop, tablet, and mobile.' }
      ],
      testimonial: {
        quote: 'Ayomide’s website design perfectly captures the luxury and precision of our architectural firm.',
        author: 'Julian Thorne',
        role: 'Managing Director, Apex Studio'
      }
    }
  },
  {
    id: 'website-design-verve',
    title: 'Website Design',
    client: 'Verve Creative Agency',
    category: 'Website Design',
    year: '2025',
    shortDescription: 'Modern agency website design featuring interactive showcase modules, fluid scroll transitions, and engaging client case study galleries.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405355/27840315_032_nilvrv.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405355/27840315_032_nilvrv.png',
    technologies: ['Figma', 'React', 'Tailwind', 'Motion', 'GSAP'],
    liveUrl: 'https://example.com/verve-design',
    stats: [
      { label: 'Brand Recognition', value: '+240%' },
      { label: 'Inbound Leads', value: '3.2x' },
      { label: 'Bounce Rate', value: '-40%' }
    ],
    caseStudy: {
      overview: 'Verve Agency needed a distinctive website design to showcase their digital capabilities to international enterprise clients.',
      challenge: 'Standard agency templates looked generic and failed to highlight Verve’s unique design thinking process.',
      solution: 'Architected a custom dark-mode web showcase with micro-animated cards, video case studies, and smooth section transitions.',
      researchFindings: [
        'Interactive project previews convert leads 2.5x faster than text summaries.',
        'Dark luxury aesthetics build immediate creative authority.'
      ],
      keyFeatures: [
        'Fluid interactive showcase cards with video hover states.',
        'Custom client testimonial carousel with real metrics proof.',
        'Streamlined 3-step project brief builder modal.'
      ],
      results: [
        { metric: '3.2x', description: 'Growth in high-ticket inbound project inquiries.' },
        { metric: '-40%', description: 'Reduction in homepage bounce rates within the first month.' },
        { metric: '99%', description: 'Lighthouse accessibility and performance index score.' }
      ],
      testimonial: {
        quote: 'Ayomide gave us a web presence that immediately sets us apart from every competitor.',
        author: 'Clara Mercer',
        role: 'Founder & CEO, Verve Digital'
      }
    }
  },
  {
    id: 'website-redesign-nova',
    title: 'Website Redesign',
    client: 'Nova Enterprise Platform',
    category: 'Website Redesign',
    year: '2025',
    shortDescription: 'Complete B2B platform website redesign streamlining product value propositions, eliminating conversion friction, and boosting trial signups by 165%.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405266/25332547_web_pages_presentation_mock_up_05jui_adu6qt.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405266/25332547_web_pages_presentation_mock_up_05jui_adu6qt.png',
    technologies: ['Figma', 'UX Audit', 'React', 'Tailwind', 'A/B Testing'],
    liveUrl: 'https://example.com/nova-redesign',
    stats: [
      { label: 'Trial Signups', value: '+165%' },
      { label: 'Drop-off Rate', value: '-52%' },
      { label: 'Lighthouse Score', value: '98/100' }
    ],
    caseStudy: {
      overview: 'Nova Cloud was losing visitors due to an outdated homepage layout with unclear CTAs. We executed a complete Website Redesign.',
      challenge: 'High drop-off on pricing and product feature pages due to dense text and lack of visual proof.',
      solution: 'Redesigned the entire site with clear visual hierarchy, interactive feature comparison tables, and frictionless trial sign-up flows.',
      researchFindings: [
        'Simplifying the navigation menu from 12 items to 5 core links increased user flow clarity.',
        'Interactive product feature demos raised conversions by 84%.'
      ],
      keyFeatures: [
        'Interactive B2B pricing plan comparison table with currency toggle.',
        'High-contrast hero section with animated product preview mockup.',
        'Direct 1-on-1 strategy call booking integration.'
      ],
      results: [
        { metric: '+165%', description: 'Increase in free trial signups within 60 days of redesign launch.' },
        { metric: '-52%', description: 'Decrease in drop-off rate across key marketing funnels.' },
        { metric: '98/100', description: 'Lighthouse performance score achieved on all device sizes.' }
      ],
      testimonial: {
        quote: 'The website redesign by Ayomide immediately doubled our inbound trial leads. Extraordinary execution.',
        author: 'Liam Sterling',
        role: 'VP of Marketing, Nova Cloud'
      }
    }
  },
  {
    id: 'website-redesign-stellar',
    title: 'Website Redesign',
    client: 'Stellar Capital Group',
    category: 'Website Redesign',
    year: '2024',
    shortDescription: 'High-impact corporate website redesign transforming legacy investor portals into a sleek, authoritative digital experience with dark luxury aesthetics.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405277/25332541_website_showcase_mock_up_02_d1zms8.jpg',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405277/25332541_website_showcase_mock_up_02_d1zms8.jpg',
    technologies: ['Figma', 'Webflow', 'Redesign Audit', 'UI/UX', 'SEO'],
    liveUrl: 'https://example.com/stellar-redesign',
    stats: [
      { label: 'Investor Inquiries', value: '+210%' },
      { label: 'Page Speed', value: '0.6s' },
      { label: 'NPS Lift', value: '+68' }
    ],
    caseStudy: {
      overview: 'Stellar Capital wanted their online web presence to accurately reflect their $500M+ portfolio management stature. We delivered a full Website Redesign.',
      challenge: 'Outdated corporate website look failed to inspire trust among modern tech investors.',
      solution: 'Overhauled visual styling with deep charcoal tones, subtle gold accents, crisp typography, and interactive portfolio performance metrics.',
      researchFindings: [
        'Institutional partners evaluate digital credibility within 5 seconds of loading.',
        'Clear leadership and portfolio metrics build instant investor confidence.'
      ],
      keyFeatures: [
        'Interactive portfolio fund breakdown with animated metric counters.',
        'Executive team biography drawers with direct contact links.',
        'Secure investor deck request modal with instant response.'
      ],
      results: [
        { metric: '+210%', description: 'Increase in institutional investor meeting requests.' },
        { metric: '0.6s', description: 'Optimized page load speed across all modern browsers.' },
        { metric: '+68', description: 'Net Promoter Score increase among corporate partners.' }
      ],
      testimonial: {
        quote: 'Ayomide transformed our public face into a world-class institutional platform. Truly remarkable work.',
        author: 'Harrison Vance',
        role: 'Senior Partner, Stellar Capital'
      }
    }
  },
  {
    id: 'landing-page-pulse',
    title: 'Landing Page',
    client: 'Pulse Pay Fintech',
    category: 'Landing Page',
    year: '2025',
    shortDescription: 'Conversion-focused SaaS landing page built with compelling hero hierarchy, interactive feature comparison cards, and high-converting CTA paths.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405558/27840315_03fdhjm_kv4ire.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405558/27840315_03fdhjm_kv4ire.png',
    technologies: ['Figma', 'Framer', 'Landing Page UX', 'Tailwind', 'Conversion Optimization'],
    liveUrl: 'https://example.com/pulse-landing',
    stats: [
      { label: 'Conversion Rate', value: '14.8%' },
      { label: 'App Installs', value: '50K+' },
      { label: 'CPA Reduction', value: '-38%' }
    ],
    caseStudy: {
      overview: 'Pulse Pay needed a high-converting landing page to launch their mobile payment app during a major marketing campaign.',
      challenge: 'Paid traffic ad campaigns suffered high bounce rates due to generic landing page messaging.',
      solution: 'Designed a dynamic, mobile-optimized landing page with instant app store badges, social proof highlights, and an interactive fee calculator.',
      researchFindings: [
        'Clear visual proof of zero hidden fees increased signup completion by 65%.',
        'Mobile-first single-column CTA flow outperformed multi-step forms.'
      ],
      keyFeatures: [
        'Interactive fee comparison slider comparing traditional banks vs Pulse Pay.',
        'Animated customer testimonial carousel with verified app badges.',
        '1-Tap SMS download link sender for mobile app installation.'
      ],
      results: [
        { metric: '14.8%', description: 'Highest conversion rate recorded across all paid campaign landing pages.' },
        { metric: '50,000+', description: 'App downloads driven in the first 30 days post-launch.' },
        { metric: '-38%', description: 'Reduction in customer acquisition cost (CPA).' }
      ],
      testimonial: {
        quote: 'Ayomide created the highest-converting landing page we have ever run. The design quality is superb.',
        author: 'Maya Lin',
        role: 'Growth Marketing Lead, Pulse Pay'
      }
    }
  },
  {
    id: 'landing-page-zenith',
    title: 'Landing Page',
    client: 'Zenith AI Assistant',
    category: 'Landing Page',
    year: '2025',
    shortDescription: 'Product launch landing page designed for rapid user acquisition, featuring live ROI calculators, dynamic customer proof, and instant onboarding.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405472/25332543_website_showcase_mock_up_04_2_2_m9djzs.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785405472/25332543_website_showcase_mock_up_04_2_2_m9djzs.png',
    technologies: ['Figma', 'React', 'Motion', 'Tailwind', 'CRO'],
    liveUrl: 'https://example.com/zenith-landing',
    stats: [
      { label: 'Signups Goal', value: '280%' },
      { label: 'Viral Sharing', value: '4.2k' },
      { label: 'Avg Time on Page', value: '3m 45s' }
    ],
    caseStudy: {
      overview: 'Zenith AI required a memorable landing page design for their product waitlist launch.',
      challenge: 'Explaining AI product capability without confusing non-technical decision makers.',
      solution: 'Structured an engaging landing page with interactive prompt demo cards, video explainer snippets, and a live waitlist counter.',
      researchFindings: [
        'Live interactive product demos boost landing page signup rate by over 90%.',
        'Social proof badges build immediate credibility for AI tools.'
      ],
      keyFeatures: [
        'Interactive AI prompt trial widget right in the landing page hero.',
        'Real-time waitlist position counter with referral link generator.',
        'Sleek dark glassmorphic layout optimized for all screen resolutions.'
      ],
      results: [
        { metric: '280%', description: 'Exceeded initial waitlist signup targets before product launch.' },
        { metric: '4,200+', description: 'Viral social shares generated directly from the landing page.' },
        { metric: '3m 45s', description: 'Average time spent exploring product feature demos on page.' }
      ],
      testimonial: {
        quote: 'Ayomide’s landing page design was pivotal in generating early buzz for our AI platform.',
        author: 'Alexander Frost',
        role: 'Founder, Zenith AI'
      }
    }
  },
  {
    id: 'ui-ux-design-orion',
    title: 'UI/UX Design',
    client: 'Orion Operational Suite',
    category: 'UI/UX Design',
    year: '2025',
    shortDescription: 'Intuitive UI/UX design architecture for high-density analytics, delivering custom dashboard widgets, keyboard shortcuts, and dark-mode data visualization.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785406859/25332547_web_pages_presentation_mock_up_05rtcyhv_uijzrr.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785406859/25332547_web_pages_presentation_mock_up_05rtcyhv_uijzrr.png',
    technologies: ['Figma', 'UI/UX Design', 'Design Systems', 'Data Viz', 'Tailwind'],
    liveUrl: 'https://example.com/orion-uiux',
    stats: [
      { label: 'Workflow Speed', value: '2.5x' },
      { label: 'Error Rate', value: '-65%' },
      { label: 'User Adoption', value: '96%' }
    ],
    caseStudy: {
      overview: 'Orion needed an expert UI/UX Design overhaul for their operations dashboard to reduce cognitive overload for daily analysts.',
      challenge: 'Dense spreadsheets and cluttered menus caused frequent data entry errors and slow processing times.',
      solution: 'Created a sleek dark UI/UX system with customizable widget drag-and-drop layouts, contextual sidebars, and high-visibility status tags.',
      researchFindings: [
        'Customizable dashboards improve daily analyst productivity by 50%.',
        'High-contrast dark themes reduce visual eye fatigue during long monitoring shifts.'
      ],
      keyFeatures: [
        'Modular drag-and-drop dashboard widget system.',
        'Keyboard-driven search command palette (⌘K) for rapid navigation.',
        'Real-time operational alerts with visual status indicators.'
      ],
      results: [
        { metric: '2.5x', description: 'Increase in operational workflow execution speed.' },
        { metric: '-65%', description: 'Reduction in data entry and reporting error rates.' },
        { metric: '96%', description: 'User adoption rate across enterprise team members.' }
      ],
      testimonial: {
        quote: 'Ayomide’s UI/UX design transformed our complex data environment into a joy to use.',
        author: 'Nadia Petrov',
        role: 'Head of Operations, Orion Tech'
      }
    }
  },
  {
    id: 'ui-ux-design-hyperion',
    title: 'UI/UX Design',
    client: 'Hyperion Mobile Platform',
    category: 'UI/UX Design',
    year: '2024',
    shortDescription: 'User-centered mobile and web UI/UX design featuring frictionless micro-interactions, accessible component tokens, and optimized multi-step workflows.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785406650/25332541_website_showcase_mock_up_02tcg_kubhvo.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785406650/25332541_website_showcase_mock_up_02tcg_kubhvo.png',
    technologies: ['Figma', 'Prototyping', 'User Research', 'UI/UX', 'Mobile Design'],
    liveUrl: 'https://example.com/hyperion-uiux',
    stats: [
      { label: 'App Rating', value: '4.9/5' },
      { label: 'User Retention', value: '+78%' },
      { label: 'Task Speed', value: '3.1x' }
    ],
    caseStudy: {
      overview: 'Hyperion required an end-to-end UI/UX Design solution for their cross-platform mobile app and companion web portal.',
      challenge: 'Inconsistent navigation patterns between iOS and Web were confusing active subscribers.',
      solution: 'Designed a unified UI/UX component library with haptic feedback specs, smooth gesture navigation, and clear onboarding flows.',
      researchFindings: [
        'Consistent design token usage across mobile and web increased retention by 78%.',
        'Micro-animations during loading states reduced user perceived wait times.'
      ],
      keyFeatures: [
        'Unified cross-platform UI/UX design system in Figma.',
        'Interactive prototype with full micro-interaction motion specs.',
        'Accessible color palettes and WCAG 2.1 AA compliant typography.'
      ],
      results: [
        { metric: '4.9/5', description: 'User rating score maintained across mobile app stores.' },
        { metric: '+78%', description: 'Increase in 90-day active user retention.' },
        { metric: '3.1x', description: 'Faster completion speed for primary user tasks.' }
      ],
      testimonial: {
        quote: 'Ayomide’s masterclass in UI/UX design delivered an app that our users genuinely love using every day.',
        author: 'Evelyn Reed',
        role: 'Product Owner, Hyperion'
      }
    }
  },
  {
    id: 'website-design-solaria',
    title: 'Website Design',
    client: 'Solaria Renewable Energy',
    category: 'Website Design',
    year: '2025',
    shortDescription: 'Custom high-impact website design engineered with clean grid structures, interactive energy ROI calculators, and responsive visual showcases.',
    thumbnail: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785407712/25332541_website_showcase_mock_up_02iop_hq7xhq.png',
    heroImage: 'https://res.cloudinary.com/qlpaofpk/image/upload/v1785407712/25332541_website_showcase_mock_up_02iop_hq7xhq.png',
    technologies: ['Figma', 'Webflow', 'Grid Layout', 'UI/UX', 'Tailwind'],
    liveUrl: 'https://example.com/solaria-design',
    stats: [
      { label: 'Lead Inquiries', value: '+220%' },
      { label: 'User Engagement', value: '4m 30s' },
      { label: 'Conversion Lift', value: '+45%' }
    ],
    caseStudy: {
      overview: 'Solaria Energy needed a modern, trustworthy website design to present their green technology solutions to commercial and residential buyers.',
      challenge: 'Complex solar panel specifications and financing options were overwhelming potential buyers on their previous web platform.',
      solution: 'Crafted a clean, high-contrast website design with interactive solar output calculators, clear visual breakdown cards, and seamless consultation booking.',
      researchFindings: [
        'Interactive financial savings estimators increased consultation booking rates by 82%.',
        'Clean editorial typography paired with real project photos established instant market trust.'
      ],
      keyFeatures: [
        'Interactive solar ROI savings calculator.',
        'High-resolution commercial project portfolio showcase.',
        '1-Click consultation booking integration.'
      ],
      results: [
        { metric: '+220%', description: 'Increase in qualified commercial consultation requests.' },
        { metric: '4m 30s', description: 'Average session duration exploring technical solutions.' },
        { metric: '+45%', description: 'Conversion rate improvement across all landing sections.' }
      ],
      testimonial: {
        quote: 'Ayomide delivered a website design that perfectly balances technical precision with engaging visual elegance.',
        author: 'Marcus Vance',
        role: 'VP of Commercial Strategy, Solaria'
      }
    }
  }
];

export const SERVICES: Service[] = [
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    tagline: 'Crafting intuitive digital interfaces that feel effortless.',
    description: 'Data-informed user experience architecture paired with visual elegance. I build interfaces that delight users and drive business conversions.',
    iconName: 'Layout',
    deliverables: ['User Journey Mapping', 'Hi-Fi Figma Design', 'Interactive Prototypes', 'User Testing', 'Component Libraries'],
    tools: ['Figma', 'Protopie', 'UserTesting', 'Miro'],
    idealFor: 'SaaS products, web applications, and digital platforms looking for world-class user experiences.',
    startingPrice: '$250'
  },
  {
    id: 'website-design',
    title: 'Website Design',
    tagline: 'Custom luxury websites engineered to convert visitors into clients.',
    description: 'High-impact landing pages and multi-page marketing websites with Apple-inspired minimalism, bespoke animations, and flawless responsiveness.',
    iconName: 'Globe',
    deliverables: ['Custom Layouts', 'Responsive Mobile Design', 'Motion Guidelines', 'SEO Architecture', 'Asset Optimization'],
    tools: ['Figma', 'Webflow', 'React', 'GSAP', 'Tailwind'],
    idealFor: 'Forward-thinking brands, tech startups, and agency clients seeking an award-winning web presence.',
    startingPrice: '$350'
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    tagline: 'Transforming legacy sites into high-converting conversion engines.',
    description: 'I diagnose drop-offs, fix design debt, update branding aesthetics, and rebuild outdated web portals for dramatic metrics improvement.',
    iconName: 'RefreshCw',
    deliverables: ['UX Audit Report', 'Heuristic Evaluation', 'A/B Conversion Architecture', 'Complete Visual Overhaul', 'Migration Support'],
    tools: ['Figma', 'Hotjar', 'Google Analytics', 'Lighthouse'],
    idealFor: 'Established businesses with underperforming sites that need higher conversion rates and modern aesthetics.',
    startingPrice: '$450'
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    tagline: 'Laser-focused sales & launch pages optimized for maximal ROI.',
    description: 'Psychology-backed layout structures, persuasive copy placement, micro-interactions, and clear conversion paths for product launches.',
    iconName: 'Zap',
    deliverables: ['Hero Section Design', 'Value Prop Architecture', 'Social Proof Cards', 'CTA Funnels', 'Performance Audits'],
    tools: ['Figma', 'Framer', 'Unbounce', 'Tailwind CSS'],
    idealFor: 'Product launches, marketing campaigns, and paid traffic funnels requiring maximum conversion performance.',
    startingPrice: '$250'
  },
  {
    id: 'mobile-app-design',
    title: 'Mobile App Design',
    tagline: 'Native iOS & Android mobile interfaces crafted for engagement.',
    description: 'Pixel-perfect mobile application design adhering to Apple Human Interface Guidelines and Google Material Design 3 standards.',
    iconName: 'Smartphone',
    deliverables: ['iOS / Android Screens', 'Touch Gesture Maps', 'App Store Assets', 'Micro-Animations', 'Developer Specs'],
    tools: ['Figma', 'Protopie', 'Lottie', 'Xcode Canvas'],
    idealFor: 'Startups and enterprises developing consumer or B2B mobile applications.',
    startingPrice: '$550'
  },
  {
    id: 'saas-design',
    title: 'SaaS Product Design',
    tagline: 'Complex dashboards simplified for seamless daily workflows.',
    description: 'Deep complex SaaS interfaces, data dashboards, role-based controls, and admin portals engineered for clarity and cognitive ease.',
    iconName: 'Cpu',
    deliverables: ['Dashboard Systems', 'Data Visualization Views', 'Onboarding Flows', 'Settings & Billing Layouts', 'Figma Libraries'],
    tools: ['Figma', 'D3.js', 'Recharts', 'Storybook'],
    idealFor: 'B2B software companies needing clean interfaces for high-density information.',
    startingPrice: '$750'
  },
  {
    id: 'design-systems',
    title: 'Design Systems',
    tagline: 'Consistent component libraries that accelerate development by 50%+',
    description: 'Scalable tokenized design systems bridging Figma and codebase. I establish reusable UI libraries, typography scales, and guidelines.',
    iconName: 'Layers',
    deliverables: ['Figma Component Library', 'Design Tokens', 'Storybook Specs', 'Usage Guidelines', 'Governance Frameworks'],
    tools: ['Figma Tokens', 'Storybook', 'Tailwind', 'Style Dictionary'],
    idealFor: 'Growing product teams seeking unified branding and rapid cross-functional shipping.',
    startingPrice: '$1,250'
  },
  {
    id: 'wireframing-prototyping',
    title: 'Wireframing & Prototyping',
    tagline: 'Interactive clickable prototypes before writing a single line of code.',
    description: 'Low and high-fidelity clickable wireframes to test user flows, validate hypotheses with stakeholders, and avoid costly code rewrites.',
    iconName: 'Compass',
    deliverables: ['Lo-Fi Wireframe Maps', 'Clickable Figma Prototypes', 'Usability Test Scripts', 'Friction Point Reports'],
    tools: ['Figma', 'Balsamiq', 'Protopie', 'Maze'],
    idealFor: 'Early-stage ideas and product updates needing fast validation before full design investment.',
    startingPrice: '$250'
  },
  {
    id: 'ux-research',
    title: 'UX Research & Strategy',
    tagline: 'Uncovering deep user insights to fuel high-impact design decisions.',
    description: 'Qualitative and quantitative research, user interviews, competitor matrix analysis, and usability testing that drive strategic product direction.',
    iconName: 'Search',
    deliverables: ['User Personas', 'Competitor Analysis', 'Usability Reports', 'Information Architecture Maps', 'Strategic Roadmap'],
    tools: ['Maze', 'Hotjar', 'Miro', 'Dovetail', 'Otter.ai'],
    idealFor: 'Teams looking to solve retention issues, enter new markets, or base product decisions on real user data.',
    startingPrice: '$300'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Discovery',
    subtitle: 'Alignment & Business Goals',
    description: 'We kick off with an in-depth alignment call to map your business objectives, target audience demographics, brand positioning, and project success metrics.',
    deliverables: ['Project Scope Document', 'Success KPI Definition', 'Stakeholder Alignment Brief'],
    tools: ['Notion', 'Miro', 'Zoom'],
    duration: 'Week 1'
  },
  {
    number: 2,
    title: 'UX Research & Audit',
    subtitle: 'User Behavior Analysis',
    description: 'I analyze user behavior analytics, evaluate competitors, conduct heuristic audits on existing sites, and synthesize key user friction points.',
    deliverables: ['UX Audit Report', 'User Persona Cards', 'Information Architecture Diagram'],
    tools: ['Hotjar', 'Google Analytics', 'Figma', 'Dovetail'],
    duration: 'Week 1 - 2'
  },
  {
    number: 3,
    title: 'Wireframing',
    subtitle: 'Structural Architecture',
    description: 'Before aesthetic polish, we construct low-fidelity wireframes to finalize page structure, visual hierarchy, user journey pathways, and CTA placements.',
    deliverables: ['Lo-Fi Wireframes', 'User Flow Diagram', 'Content Strategy Map'],
    tools: ['Figma', 'Whimsical'],
    duration: 'Week 2'
  },
  {
    number: 4,
    title: 'UI Design',
    subtitle: 'Visual Perfection & Aesthetics',
    description: 'This is where visual magic happens. I craft high-fidelity screens featuring bespoke glassmorphic cards, typography scales, smooth gradients, and dark luxury palettes.',
    deliverables: ['Hi-Fi Screen Mockups', 'Component Library', 'Brand Style Guide'],
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    duration: 'Week 3 - 4'
  },
  {
    number: 5,
    title: 'Prototyping & Motion',
    subtitle: 'Interactive Experience',
    description: 'I introduce fluid motion design, hover micro-interactions, page transition states, and interactive click-through prototypes for stakeholder sign-off.',
    deliverables: ['Interactive Clickable Prototype', 'Motion Specs Video', 'Micro-Interaction Tokens'],
    tools: ['Figma', 'Protopie', 'Lottie'],
    duration: 'Week 4'
  },
  {
    number: 6,
    title: 'Development Support',
    subtitle: 'Pixel-Perfect Handoff',
    description: 'I collaborate closely with frontend engineers, providing precise design tokens, asset exports, responsive guidelines, and conducting QA checks on built code.',
    deliverables: ['Developer Handoff File', 'Exported SVG/WebP Assets', 'Design QA Audit Checklist'],
    tools: ['Figma', 'Storybook', 'Zeplin', 'GitHub'],
    duration: 'Week 5'
  },
  {
    number: 7,
    title: 'Launch & Optimization',
    subtitle: 'Going Live & Iteration',
    description: 'We launch your platform, run live conversion tracking, review post-launch user analytics, and fine-tune for continuous high performance.',
    deliverables: ['Launch Support', 'Post-Launch Analytics Review', 'Optimization Recommendations'],
    tools: ['Hotjar', 'Google Search Console', 'Lighthouse'],
    duration: 'Ongoing'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Lin',
    role: 'Chief Product Officer',
    company: 'Vanguard SaaS Solutions',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    content: 'Ayomide is the rare unicorn who understands both high-end luxury aesthetics and hard metrics. Our website redesign boosted our demo conversions by 184% in the first two months alone.',
    rating: 5,
    projectType: 'Website Redesign',
    impactMetric: '+184% Conversion'
  },
  {
    id: 't2',
    name: 'Marcus Vance',
    role: 'VP of Product',
    company: 'Nexus Global',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    content: 'The dark glassmorphic design system Ayomide engineered for our trading dashboard reduced task completion times by 42%. Our enterprise clients cannot stop raving about it.',
    rating: 5,
    projectType: 'SaaS UX Design',
    impactMetric: '-42% Task Time'
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Creative Director',
    company: 'Lumina Maison Paris',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    content: 'Working with Ayomide felt like collaborating with a Paris couture house. Flawless attention to detail, motion typography, and 3D product showcase that elevated our brand instantly.',
    rating: 5,
    projectType: 'Luxury E-Commerce',
    impactMetric: '+128% Order Value'
  },
  {
    id: 't4',
    name: 'Dr. Aris Thorne',
    role: 'Chief Medical Officer',
    company: 'Aether Health Tech',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    content: 'Ayomide turned a stressful medical appointment process into a calm, humanized, 2-tap experience. The app rating skyrocketed to 4.9 stars across 18,000 reviews.',
    rating: 5,
    projectType: 'Mobile App UX',
    impactMetric: '4.9 ★ App Rating'
  },
  {
    id: 't5',
    name: 'David Chen',
    role: 'CTO',
    company: 'Horizon Media Group',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    content: 'The design system Ayomide built unified 14 media portals in record time. Developer handoff friction vanished, and our engineering team now ships features 55% faster.',
    rating: 5,
    projectType: 'Design Systems',
    impactMetric: '+55% Handoff Speed'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Figma', category: 'Design', proficiency: 98, experience: '8+ Years', icon: 'Figma', highlight: true },
  { name: 'Adobe XD', category: 'Design', proficiency: 92, experience: '6+ Years', icon: 'Layout' },
  { name: 'Photoshop', category: 'Design', proficiency: 95, experience: '9+ Years', icon: 'Image' },
  { name: 'Illustrator', category: 'Design', proficiency: 90, experience: '8+ Years', icon: 'PenTool' },
  { name: 'Framer', category: 'Prototyping', proficiency: 94, experience: '5+ Years', icon: 'Layers', highlight: true },
  { name: 'Webflow', category: 'Prototyping', proficiency: 92, experience: '6+ Years', icon: 'Globe', highlight: true },
  { name: 'HTML5 & CSS3', category: 'Development', proficiency: 96, experience: '10+ Years', icon: 'Code' },
  { name: 'JavaScript / ES6+', category: 'Development', proficiency: 90, experience: '7+ Years', icon: 'Terminal' },
  { name: 'React', category: 'Development', proficiency: 88, experience: '5+ Years', icon: 'Atom', highlight: true },
  { name: 'Tailwind CSS', category: 'Development', proficiency: 98, experience: '5+ Years', icon: 'Palette', highlight: true },
  { name: 'Notion', category: 'Strategy', proficiency: 95, experience: '6+ Years', icon: 'FileText' },
  { name: 'Protopie', category: 'Prototyping', proficiency: 89, experience: '4+ Years', icon: 'Smartphone' },
  { name: 'Design Systems', category: 'Design', proficiency: 96, experience: '7+ Years', icon: 'Cpu', highlight: true },
  { name: 'UX Research & Maze', category: 'Strategy', proficiency: 91, experience: '6+ Years', icon: 'Search' }
];

export const STATISTICS: Statistic[] = [
  { id: 'projects', value: 120, suffix: '+', label: 'Projects Completed', description: 'Across SaaS, E-Commerce, Health, & FinTech', icon: 'CheckCircle' },
  { id: 'clients', value: 65, suffix: '+', label: 'Happy Global Clients', description: 'In USA, Europe, UK, UAE, & Singapore', icon: 'Users' },
  { id: 'experience', value: 5, suffix: '+', label: 'Years Experience', description: 'Specializing in UI/UX & Web Redesign', icon: 'Award' },
  { id: 'awards', value: 14, suffix: '', label: 'Design Awards', description: 'Awwwards, FWA, & CSS Design Awards', icon: 'Trophy' }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is your typical project timeline for a complete website redesign?',
    answer: 'A standard website redesign or full UI/UX product overhaul takes between 3 to 6 weeks, depending on project scale and complexity. We begin with a 1-week research & wireframing phase, followed by 2-3 weeks of hi-fi UI design and motion prototyping, and 1-2 weeks of developer handoff and QA testing.',
    category: 'Timeline'
  },
  {
    id: 'faq-2',
    question: 'How do you price your UI/UX and web redesign projects?',
    answer: 'I offer both project-based fixed pricing and monthly retainer options for product teams. Projects start from $250 for high-converting landing pages up to $1,250 for complex multi-page SaaS platforms or design system architectures. Every quote is transparent with zero hidden fees.',
    category: 'Pricing'
  },
  {
    id: 'faq-3',
    question: 'Do you write front-end code or only provide Figma files?',
    answer: 'Both! I provide clean, pixel-perfect Figma files with auto-layout and design tokens, as well as production-ready React / Tailwind CSS / Webflow code. If your internal dev team is building the code, I provide complete developer specs, asset exports, and design QA reviews.',
    category: 'Process'
  },
  {
    id: 'faq-4',
    question: 'Why should I choose a Web Redesign Specialist instead of a standard template?',
    answer: 'Generic templates are not tailored to your specific user audience or conversion funnels. A dedicated redesign addresses drop-off bottlenecks, improves accessibility, speeds up page load times, aligns with high-end luxury aesthetic standards, and directly drives higher sales conversions and retention.',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'What do you need from me to get started on a project?',
    answer: 'To kick off, I just need access to your current website/product (if doing a redesign), a brief overview of your business goals, target user profile, and any existing brand assets. We begin with a structured 30-minute discovery call to map out everything clearly.',
    category: 'Process'
  },
  {
    id: 'faq-6',
    question: 'How do we communicate throughout the project lifecycle?',
    answer: 'We communicate through a dedicated Slack/Teams channel, twice-weekly async video Loom updates, and weekly live Figma review calls. You get live access to the working Figma file so you are never left in the dark.',
    category: 'Process'
  }
];
