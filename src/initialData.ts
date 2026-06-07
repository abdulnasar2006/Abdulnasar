/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ContactInquiry, SkillCategory } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p_doctor',
    title: 'Doctor Appointment Application',
    description: 'A clinic appointment booking system with patient registration and scheduling.',
    longDescription: 'A full-stack doctor appointment application that supports patient sign-up, doctor schedules, booking flows, and an admin dashboard for managing appointments. Built as a practical clinic management tool.',
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAlAMBIgACEQEDEQH/xAAcAAEAAgIDAQAAAAAAAAAAAAAABQcEBgECAwj/xAA+EAABAwMCBAIHBgQEBwAAAAABAAIDBAUREiEGMUFRE3EHFCJhgZGhFTJCUrHBFjNi0SM0cvEkQ1OCsuLw/8QAGQEBAAMBAQAAAAAAAAAAAAAAAAIDBAUF/8QAJBEAAgMAAgICAgMBAAAAAAAAAAECAxEEIRIxIjITQRRRgSP/2gAMAwEAAhEDEQH/ALxREQBERAEREAReFZVQ0dO6epkbHG0ZLitCvfpAqCXR2mFjGdJpRknybyChKaj7LK6pWfUsPKZVD3G/3ascTU3Orf7myFg+TcBRBuNdC7XFXVbD3E7/AO6q/kL+jT/ClnbPo8FcqjeHvSVebXUiO4udcaQndr8eK3/S7rv+bvzVm8Oca2q/PEMbpKaqPKCcAF3+k8j+qsjZGRRZROHtGyouFyrCkIiIAiIgCIiAIiIAiIgC4cQASdgOq5WscfXf7Ms/hsdpmqXaG4O+Obj+3xXkn4rSUIuUlFGv8WXh1fUmGP8AysXLfAce61GaAyc9mdupXvBcXNOkEOjH3mvGQVkSVlLIMOh0uP8A034x78HK58pOT07MIKCxEPJThowBhR1XDtgKeqJaUDYS/MKOcPWZhFTsdJI84axvMqJMhKWmc6o16QQO6noozlr2t0lvLB3B75XS30rQ5xmlDXZyQAThSsk9NTwl0MRlkB+8/lj3BetnhYvBXEDrnTmkrXf8ZE3Icf8AmN7+Y6/A9VtCoihvUluukFwYSTG8OcB+JvUfEZV6RSMliZJG4OY9oc0jqCtlM/KPZy+TUoS1emd0RFcZgiIgCIiAIiIAiIgCp70sXTxOJoqIH2aWnBIz+J5z+gCuBfPXpDe/+NLk55JL9Dh5aQP2PyVV31NXEW2GIyq0jnud16OrNAyT7RXjabTc7m5vqNFLMwnBfqDGt/7j+wK3/hrgZsMwdeLdTSNIzqFS6Qg9i0tA+IWRQbOjKxRXZpNBDXXecQ0EL5nE4yBsPMq0eEuEYrPEZqvTLWyfed0YOwWxUtJT0kYjpoWRMHINGFHXiG7yyj1O6QW+kaBlwpxJI4+bjpaPgVYoJGWd0pdLor/je2us94M0YxTVBLmnseo+a119Ue6sW52OtvVukpX3+KvAOW+LTMDmO9zmYx8QVVNbFPR1klJUsLJI3aSD0KhKPZorlqw7SSkDAPLkrw9Gtea/g+gc/OuEOgOTn7pIH0wqElmw0tB26lXP6HDnhVx3/wAw5W0fYo5a+BvgXKBFqOaEREAREQBERAEREBwRsqc9MHDs4u9Hc4GZhmZ4Erx+Aglwz8HO+QVyLUPSczPDUsrvuRncd8kYVdn0Zfx5ZYjR/tGaislrtdDVxWyP1Vk1bcpQHCnY92lgAPUuOM9FE8G8U3qk41+zprqLpbn1PqzZC4HWcEhzevQ+7O3ULdKO1U164Mjppg1ss9K2IyY5Fjw9mfcCAonhn0fxUV6grXsmY2nlEo1yMIyNwBjnvjc4VUWsXRpsUvJlndFp3pI9VjoIJbxLVts4k0VEVHtJK53IZ/KAHEgc/ottEwMjmDm3AKwb/a4LxbX0dSAWlwe0uGQ1zTkZHUdCOxK9Kez554abM3iNhslS+CV9Q9lI/wAPS9jdywvwNLgcBpHx87Q4o4fqOJLJRXiniZDcpoY/GhJw1+R36Yz8lIWHhOgs9wbVtgpxIwlzRHqPtEYzvyABOB71stTO2KmyQ4gbBrG5PwAUZPS6uLjLorf+ALbLSupKe4z/AGlp9mVzf8Fzh0x29+f7KxfRxaZbPwfQU9Swx1Dw6WVh5tLiTj4DA+CjrJSTaG+LGdQdiFrxg46ZC3WJgZG1o/CAFOlfsjzGl8UzuiIrzCEREAREQBERAEREAURxZQPunDlxoom6pJYHBg/qG4+oCl1wV41qPU8emkcLaarh621DHZbLA0ZAxh7Rpc0+8Fv6qehi0Lyp7LNQXGpdROidbqt5llpZBjwpDzcwjkDzI679Vmuo5Yx/gvDm/lkO/wA1T+PF0avzb0zGklMchJpZXOP4mYOfr+q9Gl8jSZGBmeTc5I81iVVygpJ3QVL9ErQCWncgHy8isCq4gijjeYGPmLWk/lG3clR3vCag2vJLokZ2Rxh0kjmsa0Zc5xwAFU/E/pFqH3qOPh6cCkgOHPLAROf10+8Y6qI9IPFFyu1ylotc1Pb2taW0/wB3xNubscxnOBy2Ws08HI8s8ioy6eMvripJPT6C4E4ut9/jMQhbS3ADLo9eoPHdp5/A8luIdnZfNVuEtM5lRHK+CZhyySNxa5p75G4V18DX+G40jaWVvh1jBl2XF3i/1ZJJJ75Vtdm/FmXkUOPyXo2xFwFyrjIEREAREQBERAEREARF1e4NY5x6DKA6vkawDURk8h1K0+8Xmqus1VTW2aSmoaU6J6mM+3I/8jD057u+XXElxPcZLZYZqiAa66oe2Cmb3keQ1vwGc+QURX00dk4apLZACZPE8Nsxx/jOzqdIe+TufeVOuPlJIrsl4xbMawWxt76qV7nOA0RgveSdhknJ5ndcXyGOJppogBtl++/ksizyOt9skEZaQJMDXzLsD/dRlHC6q4jIfqcHQ65sAnYOyc48/qpxqTtlZL0iM+TKPHjTF9s8b/wlSXSxB0sWivgpj4Uw2IIGrB7jOVo7OFLvTWyCvjgNXTSxNka6IFxbkZ9pvP5ZVl3K5110pqun4aomzMBMHrcr9LHP5EM74PXbr2Kl+DpYaq0Mo200lLPQEU1RTSEF0b2gY3GxBGCCOipsgpvWaKLZVLEUjS1ojeNbW4ecNPTyU3wzXzUdbK+ndvTt8djTz0tPtAH3A58tSk/S/aYaG4UtbAwM9aa4SaRjL24wfMg/Ra9w3rN0pdLS90+uJrfza2uYB9VicPGWHUU/OryR9C0kzainjmbye0HHZeyxbbAaajjhJ+7n5EkhZS2o5IREQBERAEREAREQBYlxl8OIAHBO/wAv/goTjO+11igpZaOGJ7ZXlj3SZODjIAx33+S1ep46lqItMtG17y3BIk0j5YKthTOS1FM74Qfi2TV1jfdr5Z3xuBttAXSvzkF0hAZGcdsOcc9wF58VH126ujydFMwMGOjjgk/+K0mqvlc6V0rJzobs2PAxoznSVtLahtU31gHacmTJ/q3/AHWqqhwnsjHdyIzhkTHDp3F0eQ3Aac9uhwPgprh+nbS0FfV4JkePBaSTkk+/zIUcf5h1cw0DdT0bdFrt0TTgzS6/ocfsfgnIxQw84q8rNf6Miw0EFsooqSHPg0zRGxziSSTzJJ5nOd/PuuvDltNPXXi4vlMhrqrU0acaGsaGgc99wd1kXAint5jYNzjYHrss6mj9XpI4uZa3c9z1Kws6KKy9NMkem0xyZ/mSvwOoAaP3Wr+jmqldxpbNIw3W5ukdix2VJemOpEt4o4xv4FOXH3a3f+infRTwdU0Mjb5c2+G97D6tCdyA4ffPYkbAdis0k5WdHRjJR4/ZZ4XKItBgCIiAIiIAiIgCIiA1/jmj9c4ZqwBl8LfGb5t3/TIVM+KPPsr8uLdVI8YyNtQ93VV7YeGaO31PjTPFRUBxMTXDZjeh08ycdTt2WinkRqg9M1vEnfNeP+mjO8RrdTmPDe5aQFNWG5D1FkUjvaiJY0e4Hb6YVpDwhFgtHlhRNnhpZeIaqQQwtEY6MAydh/dThzHZvXors4H48xmriua9z3Bx57ErZHSV8NfRPE0MlBFAA2INIkY4NAJzyI5/RbBUWa1VWTLQ05cebgwA/MbrrJaICQ6N0jS3kAcj6qu25TXosoodbesgK66VRuVLH6hM6DOrxXOa0B3vyc4+Sl6a5yS4jkjfvydgH45GxXq61vDXu8d3cNa0N+ax2UjIMyNcScfdxjf4LKvNy03t1KDSNPjoP4g4rvNTSSQiutNTTiNs+8ckYjyWuxuASTvg8uu6sG00TKGkZFFH4MYGGwtlL2Rjs3IG3u6LgWe3mobVyUNK+qDQwzuhaXkDpnGVnhSSxkJS3o5REXpAIiIAiIgCIiAIiIDq4AggjIVV8XXuo4avlRSPpvFp3MZJStZJ4eQc51kbuwRjmNlaygeJOFrVf5IprnHKXQNIBjkLdjvvjnyXsVDfmtRGUrEv+bxlTycf3p+0MFDC3p7DnY+q78NcZVFHdHOuJbMyqcGOkB0FhJ5n3Laf4Aspdn1abBJw31h+3bqtUu9jt1JdKmmihIjieAGmRx/CD1PvWyuNL1RRitnyFkrHpYLeK6BpDXVLS4kABp1b/BSzLq0HBfjH5tlV9Oxhr4Ggg5kj3x7xsrNlosajuqrYKGF1Njnunv8AarCMB7fmuaN4q6kNaQQz2nfssJ1vfjl8yva0j1euax/42kDHzVT9dF6NgREUCQREQBERAEREAREQBERAF41X8h/kiIDGjY3UNvwn9lSXGFxmj4vu0QawtZUYGQc/dC4RW1Np9FNiTj2Y9FXzfatE3DMOniB2PVwV+zsb4b9vwlEUrm20RoSSeHWRo0nZRNT7FVC5uxDwiKtFzJ8LlEUCQREQBERAEREB/9k=',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'Full-Stack',
    isFeatured: true,
    likes: 0,
    liveUrl: '',
    githubUrl: 'https://github.com/abdulnasar2006/DOCTOR-APPOINTMENT-APPLICATION'
  },
  {
    id: 'p_onboard',
    title: 'Smart Onboard AI',
    description: 'An AI-driven onboarding assistant that automates user onboarding workflows.',
    longDescription: 'Smart Onboard AI leverages machine learning to create adaptive onboarding experiences, automate user setup tasks, and provide contextual guidance to new users. Includes frontend UI and backend AI integration components.',
    image: 'https://static.vecteezy.com/system/resources/thumbnails/070/236/601/small/stack-of-textbooks-homework-time-in-study-desk-clean-editorial-photo.jpg',
    tags: ['React', 'AI', 'Node.js'],
    category: 'Full-Stack',
    isFeatured: true,
    likes: 0,
    liveUrl: '',
    githubUrl: 'https://github.com/abdulnasar2006/Smart_Onboard_AI'
  }
];

export const INITIAL_SKILLS: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: 'web',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion']
  },
  {
    title: 'Backend',
    icon: 'database',
    skills: ['Node.js', 'GraphQL', 'PostgreSQL', 'AWS & GCP', 'Microservices']
  },
  {
    title: 'Tools',
    icon: 'construction',
    skills: ['Figma', 'VS Code', 'Git/GitHub', 'Docker', 'Lighthouse']
  }
];

export const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq1',
    name: 'Sarah Jenkins',
    email: 'sarah@stripe-recruiting.com',
    subject: 'Development Partner Inquiry',
    message: 'Hello, your portfolio matches our high-fidelity product standards perfectly. We are searching for an external UI Architect to help us redesign our developer dashboard experience. Would love to hops on a brief intro call next week!',
    date: '2026-06-04T12:30:00Z',
    status: 'unread',
    replies: []
  },
  {
    id: 'inq2',
    name: 'Alex Rivera',
    email: 'arivera@venturelabs.vc',
    subject: 'Consultation Request',
    message: 'Hey, love the minimalist bento aesthetic on Quantum Dashboard. We need a rapid proof-of-concept visualizer for real-time infrastructure logistics. Let me know your current consulting availability.',
    date: '2026-06-03T16:45:00Z',
    status: 'read',
    replies: ['Hi Alex, thank you for reaching out! I would love to assist with your rapid visualization prototype. I am currently accepting consultation clients starting mid-July. Let me know a few convenient times for us to coordinate a project scope.']
  }
];
