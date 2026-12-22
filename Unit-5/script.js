fetch('student.json')
  .then((response) => {
    if (!response.ok) throw new Error('Could not load student.json');
    return response.json();
  })
  .then((student) => {
    document.getElementById('about-text').textContent = student.about;
    document.getElementById('course-name').textContent = student.course;
    document.getElementById('college-name').textContent = student.college;
    const emailLink = document.getElementById('email-link');
    emailLink.textContent = student.email;
    emailLink.href = `mailto:${student.email}`;
  })
  .catch(() => {
    document.getElementById('about-text').textContent = 'I am a computer science student learning web development and practising with small projects.';
  });
