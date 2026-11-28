// One place for links and contact details. Anything left empty is hidden on the page,
// so the site never shows a dead link.
export const SITE = {
  url: 'https://hey.shizulabs.com',
  email: 'shizulabs@gmail.com',
  repo: 'https://github.com/atpshizuu/shizu',
  social: {
    instagram: 'https://www.instagram.com/shizulabs?hvrq=b2plcGxrNDlpd2Vz&utm_source=qr',
    linkedin: 'https://www.linkedin.com/company/shizu-labs/?viewAsMember=true',
  },
}

// Track a custom event in Vercel Web Analytics (no-op until analytics is enabled on the project).
export const track = (name, data) => { 
  try 
    { window.va && window.va('event', { name, data }) } 
  catch 
    { /* ignore */ } }
