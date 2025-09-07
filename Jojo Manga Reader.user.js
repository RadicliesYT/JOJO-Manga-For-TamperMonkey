// ==UserScript==
// @name         Jojo Manga Reader
// @namespace    http://tampermonkey.net/
// @version      2025-09-07
// @description  try to take over the world!
// @author       Radiclies
// @match        https://*/*
// @icon         https://upload.wikimedia.org/wikipedia/commons/6/6e/JoJo%27s_Bizarre_Adventure_logo.png
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// ==/UserScript==

(function() {
    'use strict';

    // Your code here...
    const storageKey = 'JojoChapter';
    const jojo = 'jojo'
    event.stopPropagation();
    function myScriptFunction() {
        alert('Hi!');
        // Add the rest of your script's logic here
    }
   function Menu(){
      document.body.appendChild(rightButton);
      document.body.appendChild(leftButton);
      document.body.appendChild(middleImage);
   }
   function OnForwardClick() {
        alert('Button was clicked!');
        let x = GM_getValue(storageKey, 1);
        x = x+1;
        GM_setValue(storageKey, x);
        window.location.href = `https://w9.jojolandsmanga.com/manga/jojolands-chapter-${x}/`;
        alert(`https://w9.jojolandsmanga.com/manga/jojolands-chapter-${x}/`);
    }
   function OnBackwardClick() {
        alert('Button was clicked!');
        let x = GM_getValue(storageKey, 1);
        x = x-1;
        GM_setValue(storageKey, x);
        window.location.href = `https://w9.jojolandsmanga.com/manga/jojolands-chapter-${x}/`;
        alert(`https://w9.jojolandsmanga.com/manga/jojolands-chapter-${x}/`);
    }
    const rightButton = document.createElement('button');
    rightButton.textContent = '>';
    rightButton.id = 'tampermonkey-Right-button';
    const leftButton = document.createElement('button');
    leftButton.textContent = '<';
    leftButton.id = 'tampermonkey-Left-button';
    const middleImage = document.createElement('img');
    middleImage.src = 'https://upload.wikimedia.org/wikipedia/commons/6/6e/JoJo%27s_Bizarre_Adventure_logo.png';
    middleImage.id = 'tampermonkey-middle-img';
    GM_addStyle(`
        #tampermonkey-Right-button {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            padding: 10px 15px;
            background-color: #b33c00;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }
        #tampermonkey-Right-button:hover {
            background-color: #000000;
        }
        #tampermonkey-Left-button {
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 9999;
            padding: 10px 15px;
            background-color: #b33c00;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }
        #tampermonkey-Left-button:hover {
            background-color: #000000;
        }
        #tampermonkey-middle-img{
            position: fixed;
            top: 20px;
            padding: 10px 15px;
            z-index: 9999;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: auto;
        }
    `);
    rightButton.addEventListener('click', OnForwardClick);
    leftButton.addEventListener('click', OnBackwardClick);
    if(window.location.hostname.includes(jojo)) {
       event.stopPropagation();
       const url = window.location.href;
       const match = url.match(/jojolands-chapter-(\d+)/);
       let y;
       y = match ? parseInt(match[1], 10) : null;
       GM_setValue(storageKey,y);
       document.body.appendChild(rightButton);
       document.body.appendChild(leftButton);
       document.body.appendChild(middleImage);
    }
    GM_registerMenuCommand("Hello", myScriptFunction);
    GM_registerMenuCommand("Menu", Menu);
    //Tuff
})();