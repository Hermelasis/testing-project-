const sqlPayloads = [
  "' OR '1'='1",
  "admin' --",
  "' UNION SELECT * FROM user --",
];

const xssPayloads = [
  '<script>alert(1)</script>',
  '"/><img src=x onerror=alert(1)>',
  '<svg/onload=alert(1)>',
];

module.exports = {
  sqlPayloads,
  xssPayloads,
};
