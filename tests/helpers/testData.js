function uniqueEmail(prefix = 'qa') {
  const timestamp = Date.now();
  const rand = Math.floor(Math.random() * 100000);
  return `${prefix}.${timestamp}.${rand}@mailinator.com`;
}

function longText(length = 300) {
  return 'x'.repeat(length);
}

module.exports = {
  uniqueEmail,
  longText,
};
