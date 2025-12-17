let Dayas = document.querySelector(`.Dayas p`);

let Houras = document.querySelector(`.Houras p`);

let Minuteas = document.querySelector(`.Minuteas p`);

let Secondas = document.querySelector(`.Secondas p`);

let Dayasspan = document.querySelector(`.Dayas span`);

let Hourasspan = document.querySelector(`.Houras span`);

let Minuteasspan = document.querySelector(`.Minuteas span`);

let Secondasspan = document.querySelector(`.Secondas span`);

let cleartime = setInterval(() => {
  if (
    Dayas.textContent !== `0` ||
    Houras.textContent !== `0` ||
    Minuteas.textContent !== `0`
  ) {
    if (Secondas.textContent === `0`) {
      Secondas.textContent = 59;
    } else {
      Secondas.textContent -= 1;
    }
  } else {
    if (Secondas.textContent === `0`) {
      Minuteas.textContent += 1;
    } else {
      Secondas.textContent -= 1;
    }
  }
  // ______________________________________________________
  if (Dayas.textContent !== `0` || Houras.textContent !== `0`) {
    if (Secondas.textContent === `0`) {
      Minuteas.textContent -= 1;
      if (Minuteas.textContent === `0`) {
        Minuteas.textContent = 59;
      }
    }
  } else {
    if (Secondas.textContent === `0`) {
      Minuteas.textContent -= 1;
      if (Minuteas.textContent === `0`) {
        Minuteas.textContent = 0;
      }
    }
  }
  // ______________________________________________________
  if (Dayas.textContent !== `0`) {
    if (Minuteas.textContent === `59` && Secondas.textContent === `0`) {
      if (Houras.textContent === `0`) {
        Houras.textContent = 23;
        Dayas.textContent -= 1;
      } else {
        Houras.textContent -= 1;
      }
    }
  } else {
    if (Minuteas.textContent === `59` && Secondas.textContent === `0`) {
      if (Houras.textContent === `0`) {
        Houras.textContent = 0;
      } else {
        Houras.textContent -= 1;
      }
    }
  }
}, 1000);

let h = document.querySelector(`.body h2 `);

console.log();

h.textContent = h.textContent.toUpperCase();
