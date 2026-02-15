import { selectLevel } from "../canvas";
import { state, stateFinalBoss } from "../Podaci/State";


/**
 * Draw text on canvas, optionally centered or at custom coords.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} x — the x coordinate to draw text (interpreted per textAlign)
 * @param {number} y — the y coordinate to draw text (interpreted per textBaseline)
 * @param {object} [options]
 * @param {string} [options.font] — e.g. "48px sans-serif"
 * @param {string} [options.color] — fill color
 * @param {boolean} [options.outline] — whether to use `strokeText` instead of `fillText`
 * @param {string} [options.outlineColor]
 * @param {string} [options.align] — horizontal alignment: "left"/"center"/"right"/etc.
 * @param {string} [options.baseline] — vertical baseline: "top", "middle", "bottom", etc.
 */
export function drawText(ctx, text, x, y, options = {}) {
  const {
    font = "25px sans-serif",
    color = "black",
    outline = false,
    outlineColor = "black",
    align = "left",
    baseline = "alphabetic",
  } = options;

  ctx.save();

  ctx.font = font;
  ctx.textAlign = align;          // controls how x is interpreted :contentReference[oaicite:0]{index=0}
  ctx.textBaseline = baseline;    // controls how y is interpreted (top, middle, bottom, etc.) :contentReference[oaicite:1]{index=1}

  if (outline) {
    ctx.strokeStyle = outlineColor;
    ctx.strokeText(text, x, y);
  } else {
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  ctx.restore();
}

// dialogues.js

export function handleDialogues(playerCounter, c, drawText) {
  if (state.playerCounter < 500) {
    drawText(c, "Eh kakav lep i sunčan dan.", 100, 100);
    drawText(c, "Idem u Bingulu da pomognem roditeljima u poslu na našem imanju.", 100, 150);
  } else if (state.playerCounter > 500 && state.playerCounter < 1000) {
    drawText(c, "Posle mogu da se igram sa mojim drugarima i mojim sekama.", 100, 100);
  } else if (state.playerCounter > 1100 && state.playerCounter < 1600) {
    drawText(c, "Dobar dan drage komšije.", 100, 100);
    drawText(c, "Jeste li vredni?", 100, 150);
  } else if (state.playerCounter > 1600 && state.playerCounter < 2100) {
    drawText(c, "Ma ne pitaj nas ništa dobri naš Dušane.", 550, 150);
    drawText(c, "Zadesila nas je velika nesreća.", 550, 200);
  } else if (state.playerCounter > 2100 && state.playerCounter < 2600) {
    drawText(c, "Svi bravci su nam pobegli iz svninjaca.", 550, 150);
    drawText(c, "Rastrčali su se po celom selu", 550, 200);
    drawText(c, "i počeli da ruše sve pred sobom.", 550, 250);
  } else if (state.playerCounter > 2600 && state.playerCounter < 3100) {
    drawText(c, "Plašimo se da bi mogli da unište celo selo.", 550, 150);
    drawText(c, "A najgore od svega je što ne znamo", 550, 200);
    drawText(c, "gde su Ognjen i Milica.", 550, 250);
  } else if (state.playerCounter > 3100 && state.playerCounter < 3600) {
    drawText(c, "Ah to je grozno.",100, 150);
    drawText(c, "Ali ne plašite se. Ja ću da zaustavim svinje", 100, 200);
    drawText(c, "i da pronadjem Ognjena i Milicu.", 100, 250);

  }  
  else if (state.playerCounter > 3600 && state.playerCounter < 4100) {
    drawText(c, "Ne lupaj gluposti Dušane. Ti si samo mali dečak",450, 150);
    drawText(c, "Šta ti možeš da uradiš.", 450, 200);
    drawText(c, "Bolje bi ti bilo da pronađeš mamu i tatu.", 450, 250);
  }   else if (state.playerCounter > 4100 && state.playerCounter < 4600) {
    drawText(c, "Ma nemate frke, mlad sam i snažan.",100, 150);
    drawText(c, "I neustrašiv. Biće to mačji kašalj za mene.", 100, 200);
     
  }  
   else if (state.playerCounter > 4600 && state.playerCounter < 5100) {
    drawText(c, "Čuvaaaaj seeee.",450, 150);
      
  }  
  else if (state.playerCounter > 6100 && state.playerCounter < 6600) {
    drawText(c, "Dobar dan čika Milorade.",100, 150);
    drawText(c, "Čuo sam da su bravci pobegli iz Mladinog svinjca.",100, 200);  
  }  else if (state.playerCounter > 6600 && state.playerCounter < 7100) {
    drawText(c, "Jooj dete. Sade sam bio tamo",500, 150);
    drawText(c, "Ono je pravi haos.",500, 200);  
  }   else if (state.playerCounter > 7100 && state.playerCounter < 7600) {
    drawText(c, "Bežim kući za Ilince, a ti traži mamu i tatu.",450, 150);
  }   else if (state.playerCounter > 7600 && state.playerCounter < 8100) {
        drawText(c, "Ne možemo svi bežati. Neko mora da im se suprostavi.",100, 150);
        drawText(c, "Moram da spasim Bingulu i moje prijatelje Ognjena i Milicu.",100, 200);
  }   else if (state.playerCounter > 8100 && state.playerCounter < 8600) {
        drawText(c, "Joooj ludo dete.",450, 150);
        drawText(c, "Čuvaaaaj seeeee.",450, 200);

  }  

  

}



export function handleKumoviDialog(dosaoDoCrkveCounter, c, drawText) {
  
  
  if (state.dosaoDoCrkveCounter < 500) {
    drawText(c, "Pomaže Bog oče i majko.", 100, 100);
    drawText(c, "Pomaže Bog oče proto.", 100, 150);
  } else if (state.dosaoDoCrkveCounter > 500 && state.dosaoDoCrkveCounter < 1000) {
    drawText(c, "Bog ti pomogao Dušane.", 450, 100);
    drawText(c, "Hvala nebesima da si dobro.", 450, 150);
  } else if (state.dosaoDoCrkveCounter > 1000 && state.dosaoDoCrkveCounter < 1500) {
    drawText(c, "Kako si uspeo da dođeš dovde sam?", 450, 100);
    drawText(c, "Vidiš šta se dešava u selu.", 450, 150);
  } else if (state.dosaoDoCrkveCounter > 1500 && state.dosaoDoCrkveCounter < 2000) {
    drawText(c, "Ne brinite se za mene.", 100, 100);
    drawText(c, "Čuo sam od Mlade šta se dogodilo.", 100, 150);
  }  else if (state.dosaoDoCrkveCounter > 2000 && state.dosaoDoCrkveCounter < 2500) {
    drawText(c, "Odlučio sam da spasim Bingulu ove nesreće koja je snašla. ", 100, 100);
    drawText(c, "A moram i da pronađem Ognjena i Milicu.", 100, 150);
  } else if (state.dosaoDoCrkveCounter > 2500 && dosaoDoCrkveCounter < 3000) {
    drawText(c, "Znači ni ti ne znaš gde su. ", 400, 100);
    drawText(c, "Lela, Mica i Gaga su otišle da se igraju sa njima.", 400, 150);
  } else if (dosaoDoCrkveCounter > 3000 && state.dosaoDoCrkveCounter < 3500) {
    drawText(c, "Od jutros ih niko nije video. ", 450, 100);
    drawText(c, "Nas dvoje smo došli ovde da se pomolimo.", 450, 150);
    drawText(c, "Jer sada samo Gospod može da nam pomogne.", 450, 200);

  } else if (state.dosaoDoCrkveCounter > 3500 && state.dosaoDoCrkveCounter < 4000) {
    drawText(c, "Oooooo neeeeee. Mojeee sekeeee. ", 100, 100);
    drawText(c, "Ali, ne brinite se ja ću da ih pronađem. ", 100, 150);
  } else if (state.dosaoDoCrkveCounter > 4000 && state.dosaoDoCrkveCounter < 4500) {
    drawText(c, "Sine ne budi blesav. Ti si samo mali dečak.", 450, 100);
    drawText(c, "Ostaćeš ovde sa mnom i tatom.", 450, 150);
  } else if (state.dosaoDoCrkveCounter > 4500 && state.dosaoDoCrkveCounter < 5000) {
    drawText(c, "Majko znam da se brineš, ali ne mogu da te poslušam.", 100, 100);
    drawText(c, "Oprosti mi molim te,ali moram da idem.", 100, 150);  
  } else if (state.dosaoDoCrkveCounter > 5000 && state.dosaoDoCrkveCounter < 5500) {
    drawText(c, "Sada sve zavisi od mene. Obećavam ti da ", 100, 100);
    drawText(c, "će uskoro cela porodica biti na okupu.", 100, 150);  
  } else if (state.dosaoDoCrkveCounter > 5500 && state.dosaoDoCrkveCounter < 6000) {
    drawText(c, "I obriši te suze molim te.", 100, 100);
    drawText(c, "Ne plače se za junakom.", 100, 150);  
    drawText(c, "Vidimo se uskoro.", 100, 200);  
  } else if (state.dosaoDoCrkveCounter > 6000 && state.dosaoDoCrkveCounter < 6500) {
    drawText(c, "Čuvaaaaj seeee sine moj jedni.", 450, 100);
   
  } 

    

}

// sceneLogic.js

 // sceneLogic.js

export function handleSceneMovement(
  playerCounter,
  platforms,
  trees,
  traktori,
  kosnice,
  kuce,
  popovi,
  zvoni,
  milorad,
  player,
  keys
) {
   

  if (state.playerCounter > 980 && state.playerCounter < 1050) {
    // [...genericObjects, ...platforms, ...trees, ...traktori, ...kosnice, ...kuce, ...popovi, ...zvoni, ...miloradi].forEach((obj) => {
    //   obj.velocity.x = -1;
    //   obj.update();
    // });
   


    state.player.currentSprite = state.player.sprites.run.right;

    state.keys.right.pressed = true;
    //////////////////////////
    //player.position.x += 1;

  } else if (state.playerCounter > 1050  && state.playerCounter < 4500) {
     // if (
    //   !keys.left.pressed &&
    //   !keys.right.pressed &&
    //   !keys.up?.pressed &&
    //   !keys.down?.pressed
    // ) {
    //   player.currentSprite = player.sprites.stand.right;
    // }
    state.player.currentSprite = state.player.sprites.stand.right;
    state.keys.right.pressed = false;  //4200
  } else if (state.playerCounter > 4500 && state.playerCounter < 5100){
    

        state.keys.right.pressed = true;
        state.player.currentSprite =state. player.sprites.run.right;
       // player.position.x += 1;
 
  } else if (state.playerCounter > 5100 && state.playerCounter < 5400) {
    // if (
    //   !keys.left.pressed &&
    //   !keys.right.pressed &&
    //   !keys.up?.pressed &&
    //   !keys.down?.pressed
    // ) {
    //   player.currentSprite = player.sprites.stand.right;
    // }
     state.keys.right.pressed = false;
    state.player.currentSprite = state.player.sprites.stand.right;
  }
}


export function handleDecurlijaDialog(c) {
  
  if (state.dosaoDoKrajaCounter > 600 & state.dosaoDoKrajaCounter < 1100) {
    drawText(c, "Dušaaaan. Ljudi to je Dušaaaaan.", 450, 100);
    drawText(c, "Spašeeeni smooooo.", 450, 150);
  } else if (state.dosaoDoKrajaCounter > 1100 && state.dosaoDoKrajaCounter < 1600) {
    drawText(c, "Bato znale smo da ćeš doći.", 450, 100);
    //drawText(c, ".", 450, 150);
  } 
   else if (state.dosaoDoKrajaCounter > 1600 && state.dosaoDoKrajaCounter < 2100) {
    drawText(c, "Ljudi šta se desilo.", 100, 100);
    drawText(c, "Da li ste dobro.", 100, 150);
  } 

  else if (state.dosaoDoKrajaCounter > 2100 && state.dosaoDoKrajaCounter < 2600) {
    drawText(c, "Pobegli smo iz sela od svinja.", 450, 100);
    drawText(c, "Sakrlili smo se u kukuruzima.", 450, 150);
  } 
   else if (state.dosaoDoKrajaCounter > 2600 && state.dosaoDoKrajaCounter < 3100) {
    drawText(c, "Onda se pojavio ovaj ogromni vepar", 450, 100);
    drawText(c, "i počeo da nas juri.", 450, 150);
   
  } 
  else if (state.dosaoDoKrajaCounter > 3100 && state.dosaoDoKrajaCounter < 3600) {
    drawText(c, "Popeli smo se ovde i ne smemo da sidjemo.", 450, 100);
    drawText(c, "Ne znamo šta da radimo.", 450, 150);
  } 
   else if (state.dosaoDoKrajaCounter > 3600 && state.dosaoDoKrajaCounter < 4100) {
    drawText(c, "Ne brinite se. Ja ću da ga oteram.", 100, 100);
  } 
   else if (state.dosaoDoKrajaCounter > 4100 && state.dosaoDoKrajaCounter < 4600) {
    drawText(c, "Budiiii oprezaaaaaan.", 450, 100);
  } 


}

export function handleVeparJeGotovDijalog(c) {
  
  if (stateFinalBoss.brojacGotovogVepra > 300 & stateFinalBoss.brojacGotovogVepra < 800) {
    drawText(c, "Ljudi sredio sam veprinu.", 100, 100);
    drawText(c, "Možete da siđete.", 100, 150);
  } else if (stateFinalBoss.brojacGotovogVepra > 800 && stateFinalBoss.brojacGotovogVepra < 1300) {
    drawText(c, "Dušane spasio naaaas.", 450, 100);
    drawText(c, "Naš bata je najjači dečak na svetu.", 450, 150);
  } else if (stateFinalBoss.brojacGotovogVepra > 1300 && stateFinalBoss.brojacGotovogVepra < 1800) {
    drawText(c, "Ma dajte ljudi bio je to mačji kašalj.", 100, 100);
    drawText(c, "Neko je morao to da uradi.", 100, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 1800 && stateFinalBoss.brojacGotovogVepra < 2300) {
    drawText(c, "Moramo da pronadjemo naše roditelje.", 450, 100);
    drawText(c, "Sigurno su jako zabrinuti.", 450, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 2300 && stateFinalBoss.brojacGotovogVepra < 2800) {
    drawText(c, "Tako je. A moramo i da pomognemo u sredjivanju sela.", 100, 100);
    drawText(c, "Bravci su ga poprilično demolirali.", 100, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 2800 && stateFinalBoss.brojacGotovogVepra < 3500) {
    drawText(c, "U pravu si, ali svi zajedno ćemo lako da sredimo sve.", 435, 100);
    drawText(c, "Ako ništa bar ćemo imati da jedemo svnijetinu", 435, 150);
    drawText(c, "narednih nekoliko godina.", 435, 200);
    drawText(c, "HAAHAHAHAHHAAHAHHAAHA", 435, 250);

  }  
 

}

