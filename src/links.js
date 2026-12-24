export const EMAIL = 'himanshiat2411@gmail.com';

export const EMAIL_SUBJECT = 'Hi Himanshi - let’s build something worth the detail';
export const EMAIL_BODY = `Hi Himanshi,

I came across your portfolio and would love to connect.

I'm reaching out about:
[ ] A full-time role
[ ] A freelance project
[ ] Just saying hi

A bit about me / the project:


Looking forward to hearing from you!

Best,
[Your name]`;

export const EMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}` +
  `&su=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

// The same file on Google Drive: one address opens it, the other downloads it.
const RESUME = '1nclwuHgAKQR6ZR23vGrkVD9sNf6qe0C5';
export const RESUME_URL = `https://drive.google.com/file/d/${RESUME}/view?usp=sharing`;
export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/himanshi-meena-714543231/';
export const BEHANCE_URL = 'https://www.behance.net/himanshimeena1';
