import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const reactRoots = new WeakMap();

(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.reactHero = {
    attach: function (context, settings) {
      const containers = once('react-hero-init', '[data-react-hero]', context);
      
      containers.forEach((container) => {
        try {
          const heroDataAttr = container.getAttribute('data-react-hero');
          
          if (!heroDataAttr) {
            console.warn('React Hero: Missing data-react-hero attribute');
            return;
          }
          
          const heroData = JSON.parse(heroDataAttr);
          
          const root = createRoot(container);
          root.render(<App data={heroData} />);
          
          reactRoots.set(container, root);
        } catch (error) {
          console.error('React Hero: Failed to initialize component', {
            element: container,
            error: error.message
          });
        }
      });
    },    
    
    detach: function (context, settings, trigger) {
      if (trigger === 'unload') {
        const containers = once.filter('react-hero-init', '[data-react-hero]', context);
        
        containers.forEach((container) => {
          const root = reactRoots.get(container);
          if (root) {
            try {
              root.unmount();
              reactRoots.delete(container);
            } catch (error) {
              console.error('React Hero: Failed to unmount component', error);
            }
          }
        });
      }
    }
  };
})(Drupal, once);