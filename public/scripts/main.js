import { qs, mount } from './utils/dom.js';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import { resolveRoute, initRouter } from './router.js';
import {useState} from "./utils/state.js";

function render(view) {
  const app = qs('#app');
  mount(app,
    Header(),
    
    view,
    Footer()
  );
}

const initial = resolveRoute();
render(initial);
initRouter((v) => render(v));
