/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-54d0af47'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "assets/index-BriQp-VI.js",
    "revision": null
  }, {
    "url": "assets/index-D8b4DHJx.css",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-CwtvwXb3.js",
    "revision": null
  }, {
    "url": "index.html",
    "revision": "0c85c70af9b80651dca7ff90dc55f2c9"
  }, {
    "url": "icons/stay_icon-128x128.png",
    "revision": "f58315ad659574991230f8f6247643a6"
  }, {
    "url": "icons/stay_icon-144x144.png",
    "revision": "aeb87e489fc2d3a370c8acf26724429c"
  }, {
    "url": "icons/stay_icon-152x152.png",
    "revision": "84039769500846099a6e8e03238d25a7"
  }, {
    "url": "icons/stay_icon-192x192.png",
    "revision": "ece2125ec9a61830ca1b190feac2bc3c"
  }, {
    "url": "icons/stay_icon-256x256.png",
    "revision": "ff77eb433f3b4bb2eb3770d2ca29d797"
  }, {
    "url": "icons/stay_icon-384x384.png",
    "revision": "47ba64d83d80881565696a567f037c16"
  }, {
    "url": "icons/stay_icon-48x48.png",
    "revision": "260b8c9a17e447f715955514a8db6df9"
  }, {
    "url": "icons/stay_icon-512x512.png",
    "revision": "b3e916720f6dd93b9ffb19290a774b62"
  }, {
    "url": "icons/stay_icon-72x72.png",
    "revision": "934d4c729d66afeabcadefcf4de0b5ff"
  }, {
    "url": "icons/stay_icon-96x96.png",
    "revision": "3a60f88e6be93b932a658707e027591d"
  }, {
    "url": "manifest.webmanifest",
    "revision": "be3f5c99647f9531b36ddd76f1959c75"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
