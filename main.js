function showTab(tab) {
      document.getElementById('home').style.display = 'none';
      document.getElementById('quiz').style.display = 'none';
      if (tab === 'home') {
        document.getElementById('home').style.display = 'flex';
      } else {
        document.getElementById('quiz').style.display = 'block';
      }
    }