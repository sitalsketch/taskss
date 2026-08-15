const navBtns = document.querySelectorAll('.nav-btn');
const content = document.getElementById('content');

const topics = {
  html: {
    title: 'HTML',
    text: 'HTML (HyperText Markup Language) is the standard language for creating web pages. It uses tags to structure content like headings, paragraphs, images and links.'
  },
  css: {
    title: 'CSS',
    text: 'CSS (Cascading Style Sheets) controls the look and layout of a web page. With CSS you can set colors, fonts, spacing and even animations.'
  },
  js: {
    title: 'JavaScript',
    text: 'JavaScript makes web pages interactive. It can react to clicks, change content, validate forms and much more, right in the browser.'
  }
};

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const topic = topics[btn.dataset.topic];
    content.innerHTML = '<h2>' + topic.title + '</h2><p>' + topic.text + '</p>';
  });
});
