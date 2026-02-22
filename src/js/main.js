const fullSpins = 8;
const firstSpinTargetDeg = 140;

const secondFullSpins = 16;
const secondSpinTargetDeg = 360;

const thirdFullSpins = 32;
const thirdSpinTargetDeg = 270;

const spinWheel = document.querySelector(".spin-wheel-img");




Swal.fire({
  title: "Congratulations!",
  html: "<p>You can get <br><span class='first-popup-price'>$3,000</span></p>",
  confirmButtonText: "Ok",
  allowOutsideClick: false,
  allowEscapeKey: false,
  allowEnterKey: false,
  customClass: {
    popup: "first-popup popup-wrap",
    htmlContainer: "first-popup-container",
    confirmButton: "popup-btn first-popup-btn",
    title: "first-popup-title",
    actions: "first-popup-actions",
  }
}).then(() => {
  firstSpinWheel(firstSpinTargetDeg);
});







function firstSpinWheel(targetDeg) {
  if (!spinWheel) return;

  const totalRotation = fullSpins * 360 + targetDeg;

  spinWheel.addEventListener(
    "transitionend",
    function onSpinEnd(e) {
      if (e.propertyName !== "transform") return;
      spinWheel.removeEventListener("transitionend", onSpinEnd);
      showSecondPopup();
    },
    { once: false }
  );

  spinWheel.style.transform = `rotate(${totalRotation}deg)`;
}

function secondSpinWheel(targetDeg) {
  if (!spinWheel) return;

  const totalRotation = secondFullSpins * 360 + targetDeg;

  spinWheel.addEventListener(
    "transitionend",
    function onSpinEnd(e) {
      if (e.propertyName !== "transform") return;
      spinWheel.removeEventListener("transitionend", onSpinEnd);
      showThirdPopup();
    },
    { once: false }
  );

  spinWheel.style.transform = `rotate(${totalRotation}deg)`;
}

function thirdSpinWheel(targetDeg) {
  if (!spinWheel) return;

  const totalRotation = thirdFullSpins * 360 + targetDeg;

  spinWheel.addEventListener(
    "transitionend",
    function onSpinEnd(e) {
      if (e.propertyName !== "transform") return;
      spinWheel.removeEventListener("transitionend", onSpinEnd);
      showFinalPopup();
    },
    { once: false }
  );

  spinWheel.style.transform = `rotate(${totalRotation}deg)`;
}


function showSecondPopup() {
  return Swal.fire({
    title: "Oops! You lost &#128532;",
    html: "<p>Try again now!</p>",
    confirmButtonText: "Ok",
    icon: "success",
    allowOutsideClick: false,
    allowEscapeKey: false,
    allowEnterKey: false,
    customClass: {
      popup: "second-popup popup-wrap",
      htmlContainer: "second-popup-container popup-container",
      confirmButton: "popup-btn second-popup-btn",
      title: "uni-popup-title",
      actions: "second-popup-actions",
      icon: "unic-popup-icon",
    },
  }).then(() => {
    secondSpinWheel(secondSpinTargetDeg);
  });
}

function showThirdPopup() {
  Swal.fire({
    title: "You win <span class='third-popup-price'>$1,000</span>",
    html: "<p>Spin one more time!</p>",
    confirmButtonText: "Spin again",
    icon: "success",
    allowOutsideClick: false,
    allowEscapeKey: false,
    allowEnterKey: false,
    customClass: {
      popup: "third-popup popup-wrap",
      htmlContainer: "third-popup-container popup-container",
      confirmButton: "popup-btn third-popup-btn",
      title: "third-popup-title",
      actions: "third-popup-actions",
      icon: "unic-popup-icon",
    },
  }).then(() => {
    thirdSpinWheel(thirdSpinTargetDeg);
  });
}

function showFinalPopup() {
  Swal.fire({
    title: "Congratulations!",
    html: "<div><p class='final-popup-l-text'>You won the <span class='final-popup-price'>$5,000</span><p class='final-popup-sm-text'>on virtual balance!</p></p><br><p class='final-popup-subtitle'>Download the free app from <a href='https://google.com/' target='_blank'>App Store</a></p><a href='https://google.com/' class='popup-btn final-popup-btn' target='_blank'>Download</a></div>",
    icon: "success",
    showConfirmButton: false,
    allowOutsideClick: false,
    allowEscapeKey: false,
    allowEnterKey: false,
    customClass: {
      popup: "final-popup popup-wrap",
      htmlContainer: "final-popup-container",
      title: "uni-popup-title",
      actions: "final-popup-actions",
      icon: "unic-popup-icon",
    },
  });
}
