const message = `My Dear Samsam,\n
Happy Valentine's Day my baby!🤍\n
I just want you to know how grateful I am to have you in my life.\n
You make my days brighter, my heart calmer, and my world feel a little more complete just by being you.\n
Thank you for your love, your patience, and the way you make me feel understood and cared for.\n
I promise to keep choosing you, loving you, and growing with you—today and always.\n
I love you so much. 💕 \n            
                                                             - markyy`;

function showLetter() {
  const bgMusic = new Audio("Mahika.mp3");
  bgMusic.volume = 0.2;
  bgMusic.loop = true;
  bgMusic.play();

  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      } else {
        // Show photos after typing is complete
        showPhotos();
      }
    }

    typeWriter();
  }, 600);
}

function showPhotos() {
  const photoGallery = document.getElementById("photoGallery");
  photoGallery.style.display = "grid";
  photoGallery.style.opacity = 0;
  
  // Fade in animation
  setTimeout(() => {
    photoGallery.style.opacity = 1;
  }, 100);
}