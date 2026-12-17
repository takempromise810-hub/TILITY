// ========== REAL BIOMETRIC FINGERPRINT (WEBAUTHN) ==========
const CRED_ID_KEY = 'shalam_biometric_cred_id';

function bufToBase64url(buffer) {
  const bytes = new Uint8Array(buffer);
  let str = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    str += String.fromCharCode(bytes[i]);
  }
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64urlToBuf(base64url) {
  const pad = '='.repeat((4 - (base64url.length % 4)) % 4);
  const base64 = (base64url + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    out[i] = raw.charCodeAt(i);
  }
  return out.buffer;
}

function randomChallenge(len = 32) {
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return arr;
}

function setScanUI(active, text) {
  $('finger').classList.toggle('on', active);
  $('ring').classList.toggle('on', active);
  $('line').classList.toggle('on', active);
  $('bar').style.width = active ? '100%' : '0%';
  $('status').textContent = text;
}

function unlockApp() {
  $('status').textContent = '✅ Verified. Welcome back, Champion of Shalam';
  if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  setTimeout(() => {
    $('login').style.display = 'none';
    $('home').style.display = 'block';
    $('blof').style.display = 'flex';
    dimBlof();
  }, 700);
}

async function enrollFingerprint() {
  setScanUI(true, 'First-time setup: scan your fingerprint on sensor...');
  if (navigator.vibrate) navigator.vibrate(50);

  const userId = new TextEncoder().encode('takem-promise-delight-ekonja');

  const credential = await navigator.credentials.create({
    publicKey: {
      challenge: randomChallenge(),
      rp: {
        name: 'TILITY OF SHALAM',
        id: window.location.hostname
      },
      user: {
        id: userId,
        name: 'champion@shalam.local',
        displayName: 'Takem Promise Delight Ekonja'
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },   // ES256
        { type: 'public-key', alg: -257 }  // RS256
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required',
        residentKey: 'preferred'
      },
      timeout: 60000,
      attestation: 'none'
    }
  });

  if (!credential) throw new Error('No credential created');
  localStorage.setItem(CRED_ID_KEY, bufToBase64url(credential.rawId));
  setScanUI(false, '✅ Fingerprint saved! Scan again to enter.');
}

async function verifyFingerprint(savedCredId) {
  setScanUI(true, 'Touch your sensor to verify your fingerprint...');
  if (navigator.vibrate) navigator.vibrate(50);

  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: randomChallenge(),
      rpId: window.location.hostname,
      allowCredentials: [{
        type: 'public-key',
        id: base64urlToBuf(savedCredId),
        transports: ['internal']
      }],
      userVerification: 'required',
      timeout: 60000
    }
  });

  if (!assertion) throw new Error('Verification failed');
  unlockApp();
}

let authBusy = false;

async function handleBiometricLogin(e) {
  if (e) e.preventDefault();
  if (authBusy) return;
  authBusy = true;

  try {
    if (!window.PublicKeyCredential || !navigator.credentials) {
      setScanUI(false, '❌ Biometrics not supported in this browser/context. Use HTTPS or an app wrapper.');
      return;
    }

    const savedCredId = localStorage.getItem(CRED_ID_KEY);
    if (!savedCredId) {
      await enrollFingerprint();
    } else {
      await verifyFingerprint(savedCredId);
    }
  } catch (err) {
    // Locked out / rejected / canceled / non-matching biometric
    setScanUI(false, '🔒 Access locked: fingerprint did not match or was canceled. Try again.');
    if (navigator.vibrate) navigator.vibrate([200, 80, 200]);
  } finally {
    authBusy = false;
  }
}

$('btn').addEventListener('click', handleBiometricLogin);
