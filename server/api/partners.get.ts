export default defineEventHandler(() => {
  const partners = [
    {
      id: '1',
      name: 'Teamwire',
      logo: '/images/partners/Teamwire.png',
      category: 'SaaS',
      description: 'Leading provider of communication software.'
    },
    {
      id: '2',
      name: 'AnyDesk',
      logo: '/images/partners/AnyDesk.png',
      category: 'SaaS',
      description: 'Leading provider of the secure and intuitive remote desktop app with innovative features, perfect for seamless remote desktop application across devices.'
    },
    {
      id: '3',
      name: 'Adobe',
      logo: '/images/partners/adobe.png',
      category: 'Creative Solutions',
      description: 'Global leader in digital media and digital marketing solutions.'
    },
    {
      id: '4',
      name: 'VMware',
      logo: '/images/partners/vmware.png',
      category: 'Cloud Infrastructure',
      description: 'Leading provider of cloud infrastructure and business mobility solutions.'
    },
    {
      id: '5',
      name: 'Veeam',
      logo: '/images/partners/Veeam.png',
      category: 'Security',
      description: 'Global provider of Cloud Backup solutions.'
    },
    {
      id: '6',
      name: 'DigiCert',
      logo: '/images/partners/digicert.png',
      category: 'Security',
      description: 'Global provider of SSL/TLS certificates and other identity and authentication solutions.'
    },
    {
      id: '7',
      name: 'ManagedEgine',
      logo: '/images/partners/ManageEngine.png',
      category: 'Software Solutions',
      description: 'Provider to take control of your IT, from your security, networks, and servers to your applications, service desk, Active Directory, desktops, and mobile devices.'
    },
    {
      id: '8',
      name: 'Lenovo',
      logo: '/images/partners/lenovo.png',
      category: 'Hardware',
      description: 'Global technology leader in PC and smart device innovation.'
    },
    {
      id: '9',
      name: 'NoThreat',
      logo: '/images/partners/nothreat.png',
      category: 'Cybersecurity',
      description: 'AI-Driven Security That Learns Faster Than Attackers.'
    },
    {
      id: '10',
      name: 'Commvault',
      logo: '/images/partners/Commvault.png',
      category: 'Data Protection & Cyber Resilience Software',
      description: 'The only cloud-native platform that unifies data security, identity resilience and cyber recovery at enterprise scale.'
    },
    {
      id: '11',
      name: 'Zoho',
      logo: '/images/partners/zoho.png',
      category: 'Software',
      description: 'A unique and powerful software suite to transform the way you work.'
    },
    {
      id: '12',
      name: 'Imagicle',
      logo: '/images/partners/imagicle.png',
      category: 'Software',
      description: 'Imagicle delivers AI-powered UC and CX apps, Omnichannel Contact Center & Receptionist with Virtual Agents, Compliance & Quality Recording, and Advanced Analytics, delivering faster, smarter, and easier communication and collaboration across cloud, hybrid, and on-prem environments for Cisco/Webex and Microsoft Teams.'
    },
     {
      id: '13',
      name: 'Kaspersky',
      logo: '/images/partners/Kaspersky.png',
      category: 'Software',
      description: 'A Global Leader in next-generation cybersecurity solutions and services.'
    },
    {
      id: '14',
      name: 'Apple',
      logo: '/images/partners/Apple.webp',
      category: 'hardware, in-house operating systems, and digital services',
      description: 'Best known for designing consumer hardware, in-house operating systems, and digital services.'
    },
    {
      id: '15',
      name: 'Fortinet',
      logo: '/images/partners/Fortinet.png',
      category: 'Cybersecurity, networking and security',
      description: 'Cybersecurity and the convergence of networking and security.'
    },
    {
      id: '16',
      name: 'Zebra',
      logo: '/images/partners/Zebra.png',
      category: 'Hardware & Software',
      description: 'hardware, software and automation solutions and services for the frontline, from retail to healthcare to manufacturing to logistics and beyond. We’re the market leader in rugged mobile computing, barcode scanning, RFID readers, thermal printing and retail task management software.'
    },
    {
      id: '17',
      name: 'Vyond',
      logo: '/images/partners/Vyond.webp',
      category: 'Video Software',
      description: 'AI video creation platform.'
    },
  {
      id: '18',
      name: 'Xoralia',
      logo: '/images/partners/xoralia.png',
      category: 'Software',
      description: 'Policy, procedure and compliance management software for construction and engineering.'
    },
    {
      id: '19',
      name: 'Allegra',
      logo: '/images/partners/Allegra.jpeg',
      category: 'Hardware & Software',
      description: 'Allegra Healthcare Management is a South African software company that develops and manages technology solutions for healthcare providers.'
    },
      {
      id: '20',
      name: 'SonarQube',
      logo: '/images/partners/Sonar.svg',
      category: 'Hardware & Software',
      description: 'Helps developers deliver high quality and secure software by analyzing code they write, AI-generated code, and code leveraged from third parties (like open source libraries).'
    },
  ]
  

  return { partners }
})
