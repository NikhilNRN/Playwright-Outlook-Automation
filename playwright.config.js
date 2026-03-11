module.exports = {
  use: {
    headless: false,   // ensures browser opens for manual login
  },
  reporter: [['html', { open: 'never' }]], // generate HTML report
};
