const fs = require('fs');

console.log('=== VERIFYING DEDICATED LOGIN & REGISTER PAGES ===');

let allOk = true;

// Check login.html
if (!fs.existsSync('login.html')) {
  console.log('[login.html exists]: FAIL');
  allOk = false;
} else {
  const loginHtml = fs.readFileSync('login.html', 'utf8');
  
  const hasLogoToHome = loginHtml.includes('href="index.html" class="brand-identity"');
  console.log('[login.html] Logo links to index.html:', hasLogoToHome ? 'PASS' : 'FAIL');
  if (!hasLogoToHome) allOk = false;

  const hasGoogle = loginHtml.includes('Continue with Google');
  console.log('[login.html] Continue with Google button:', hasGoogle ? 'PASS' : 'FAIL');
  if (!hasGoogle) allOk = false;

  const hasApple = loginHtml.includes('Continue with Apple');
  console.log('[login.html] Continue with Apple button:', hasApple ? 'PASS' : 'FAIL');
  if (!hasApple) allOk = false;

  const hasEyeIcon = loginHtml.includes('bi-eye') && loginHtml.includes('togglePasswordVisibility');
  console.log('[login.html] Password eye toggle icon & function:', hasEyeIcon ? 'PASS' : 'FAIL');
  if (!hasEyeIcon) allOk = false;

  const hasRegisterLink = loginHtml.includes('href="register.html"');
  console.log('[login.html] Link to register.html:', hasRegisterLink ? 'PASS' : 'FAIL');
  if (!hasRegisterLink) allOk = false;
}

// Check register.html
if (!fs.existsSync('register.html')) {
  console.log('[register.html exists]: FAIL');
  allOk = false;
} else {
  const regHtml = fs.readFileSync('register.html', 'utf8');
  
  const hasLogoToHome = regHtml.includes('href="index.html" class="brand-identity"');
  console.log('[register.html] Logo links to index.html:', hasLogoToHome ? 'PASS' : 'FAIL');
  if (!hasLogoToHome) allOk = false;

  const hasGoogle = regHtml.includes('Continue with Google');
  console.log('[register.html] Continue with Google button:', hasGoogle ? 'PASS' : 'FAIL');
  if (!hasGoogle) allOk = false;

  const hasApple = regHtml.includes('Continue with Apple');
  console.log('[register.html] Continue with Apple button:', hasApple ? 'PASS' : 'FAIL');
  if (!hasApple) allOk = false;

  const hasEyeIcon = regHtml.includes('bi-eye') && regHtml.includes('togglePasswordVisibility');
  console.log('[register.html] Password eye toggle icon & function:', hasEyeIcon ? 'PASS' : 'FAIL');
  if (!hasEyeIcon) allOk = false;

  const hasLoginLink = regHtml.includes('href="login.html"');
  console.log('[register.html] Link to login.html:', hasLoginLink ? 'PASS' : 'FAIL');
  if (!hasLoginLink) allOk = false;
}

// Check navigation links in index.html
const indexHtml = fs.readFileSync('index.html', 'utf8');
const indexHasLoginLink = indexHtml.includes('href="login.html"');
const indexHasRegisterLink = indexHtml.includes('href="register.html"');
console.log('[index.html] Direct link to login.html:', indexHasLoginLink ? 'PASS' : 'FAIL');
console.log('[index.html] Direct link to register.html:', indexHasRegisterLink ? 'PASS' : 'FAIL');
if (!indexHasLoginLink || !indexHasRegisterLink) allOk = false;

if (!allOk) {
  console.error('\nVerification failed!');
  process.exit(1);
} else {
  console.log('\nAll dedicated auth page checks PASSED successfully!');
}
