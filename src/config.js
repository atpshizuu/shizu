// One place for links and contact details. Anything left empty is hidden on the page,
// so the site never shows a dead link.
export const SITE = {
  url: 'https://hey.shizulabs.com',
  email: 'shizulabs@gmail.com', // e.g. 'hello@shizulabs.com', shown in the footer and contact section when set
  repo: 'https://github.com/atpshizuu/shizu',
  social: {
    instagram: '', // e.g. 'https://instagram.com/shizulabs'
    youtube: '',
    x: '',
    linkedin: '',
  },
}

// Track a custom event in Vercel Web Analytics (no-op until analytics is enabled on the project).
export const track = (name, data) => { 
  try 
    { window.va && window.va('event', { name, data }) } 
  catch 
    { /* ignore */ } }
