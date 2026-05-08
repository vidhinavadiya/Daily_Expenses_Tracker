const slugifyLib = require('slugify');

function slugify(value) {
  if (!value) return '';
  return slugifyLib(value, {
    lower: true,
    strict: true
  });
}

module.exports = slugify;
