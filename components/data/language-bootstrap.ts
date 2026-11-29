/** Runs before paint (see layout.tsx) so a saved language never flashes English first. */
export const LANGUAGE_BOOTSTRAP = `
(function(){try{
  var l=localStorage.getItem('h2d-language');
  if(l!=='en'&&l!=='fr'&&l!=='ar')l='en';
  var d=document.documentElement;
  d.lang=l;d.dir=l==='ar'?'rtl':'ltr';
}catch(e){}})();
`;
