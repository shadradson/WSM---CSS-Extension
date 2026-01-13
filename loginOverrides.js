/* Example: Add a banner to the top of the page
const banner = document.createElement('div');
banner.style.position = 'fixed';
banner.style.top = '0';
banner.style.left = '0';
banner.style.width = '100%';
banner.style.padding = '10px';
banner.style.backgroundColor = '#ff5722';
banner.style.color = 'white';
banner.style.textAlign = 'center';
banner.style.zIndex = '9999';
banner.textContent = 'This page is modified by the Chrome extension!';
document.body.prepend(banner);*/

// content.js

// Get the URL for the background image



const outerfooterdiv = document.createElement('div');
const innerfooterdiv = document.createElement('div');
const footerlogodiv = document.createElement('div');

outerfooterdiv.id = 'outerfooterdiv';
innerfooterdiv.id = 'innerfooterdiv';
footerlogodiv.id = 'footerlogo';

const loginbackgroundimageURL = chrome.runtime.getURL("resources/MountainsCutoutforWebsite.png");
const imgMountainsBG = new Image();
imgMountainsBG.src = loginbackgroundimageURL;
imgMountainsBG.id = 'backgroundoverlay';

const wsmWHTLogoTXTHoriz = chrome.runtime.getURL('resources/WSM_LOGO_V2_Norm_TXT_Wht.svg');
const imgWHTLogoHori = new Image();
imgWHTLogoHori.src = wsmWHTLogoTXTHoriz;
imgWHTLogoHori.id = 'wsm-logo-wht-hori-login';

footerlogodiv.appendChild(imgWHTLogoHori);
outerfooterdiv.appendChild(imgMountainsBG);
innerfooterdiv.appendChild(footerlogodiv);
outerfooterdiv.appendChild(innerfooterdiv);
const BodyDiv = document.querySelector('body');
BodyDiv.appendChild(outerfooterdiv);


// Dynamically set the background image in the body
//const mainDiv = document.querySelector('#main');
//mainDiv.style.backgroundImage = `url('${loginbackgroundimageURL}')`;
removeStuffFromPage();
//addStuffToPage();



//remove the extra stuff
function removeStuffFromPage() {
    let ids = ["right"]
    ids.forEach((id) => {
        let element = document.getElementById(id);
        element.remove();
    });
}


