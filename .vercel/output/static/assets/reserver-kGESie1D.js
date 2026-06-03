import{c as p,u as x,r as l,j as e,C as g,M as b,P as j,b as v}from"./index-CNfhmVnK.js";import{P as f,F as N}from"./PageTransition-OgB6-RYa.js";const w=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],y=p("send",w),C=["17h00","17h30","18h00","18h30","19h00","19h30","20h00","20h30","21h00","21h30","22h00","22h30"],k=["12h00","12h30","13h00","13h30","14h00","14h30","15h00"];function M(){const{whatsapp:o}=x(),[i,c]=l.useState(!1),[s,d]=l.useState({name:"",phone:"",date:"",time:"19h00",guests:"2",occasion:"Rien de particulier",notes:""}),a=t=>r=>d(u=>({...u,[t]:r.target.value})),h=t=>{t.preventDefault();const r=`Bonjour The Jungle Rooftop,

Je souhaite réserver une table :

Nom : ${s.name}
Téléphone : ${s.phone}
Date : ${s.date}
Heure : ${s.time}
Personnes : ${s.guests}
Occasion : ${s.occasion}${i?`
Formule : Buffet du dimanche`:""}
Notes : ${s.notes||"—"}

Merci !`;window.open(v(o,r),"_blank")},m=i?k:C;return e.jsxs(f,{children:[e.jsxs("section",{className:"relative pt-32 pb-16 px-6 overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0 bg-cover bg-center opacity-25",style:{backgroundImage:"url(https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1920&q=80)"}}),e.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-night/50 to-night"}),e.jsx(N,{count:4}),e.jsxs("div",{className:"relative max-w-5xl mx-auto text-center",children:[e.jsx("p",{className:"font-accent text-tiger-light text-2xl",children:"Une table vous attend"}),e.jsx("h1",{className:"font-display text-5xl md:text-7xl mt-2",children:"Réservez Votre Table"}),e.jsx("p",{className:"text-white/70 mt-4",children:"Confirmez votre venue en quelques secondes via WhatsApp."})]})]}),e.jsxs("div",{className:"max-w-3xl mx-auto px-6 pb-16",children:[e.jsxs("form",{onSubmit:h,className:"bg-night-mid border border-border rounded-2xl p-6 md:p-10 space-y-5",children:[e.jsxs("div",{className:"grid sm:grid-cols-2 gap-5",children:[e.jsx(n,{label:"Nom complet",children:e.jsx("input",{required:!0,value:s.name,onChange:a("name"),className:"input"})}),e.jsx(n,{label:"Téléphone",children:e.jsx("input",{required:!0,type:"tel",value:s.phone,onChange:a("phone"),className:"input"})})]}),e.jsxs("label",{className:"flex items-center gap-3 cursor-pointer text-white/80",children:[e.jsx("input",{type:"checkbox",checked:i,onChange:t=>c(t.target.checked),className:"accent-tiger w-4 h-4"}),"Je réserve pour le buffet du dimanche (dès 12h)"]}),e.jsxs("div",{className:"grid sm:grid-cols-3 gap-5",children:[e.jsx(n,{label:"Date",children:e.jsx("input",{required:!0,type:"date",min:new Date().toISOString().split("T")[0],value:s.date,onChange:a("date"),className:"input"})}),e.jsx(n,{label:"Heure",children:e.jsx("select",{value:s.time,onChange:a("time"),className:"input",children:m.map(t=>e.jsx("option",{value:t,children:t},t))})}),e.jsx(n,{label:"Personnes",children:e.jsx("select",{value:s.guests,onChange:a("guests"),className:"input",children:["1","2","3","4","5","6","7","8+"].map(t=>e.jsx("option",{children:t},t))})})]}),e.jsx(n,{label:"Occasion spéciale",children:e.jsx("select",{value:s.occasion,onChange:a("occasion"),className:"input",children:["Rien de particulier","Anniversaire","Romantique","Événement professionnel","Autre"].map(t=>e.jsx("option",{children:t},t))})}),e.jsx(n,{label:"Message / Notes (optionnel)",children:e.jsx("textarea",{rows:3,value:s.notes,onChange:a("notes"),className:"input resize-none"})}),e.jsxs("button",{type:"submit",className:"w-full bg-tiger hover:bg-tiger-light text-night font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition",children:[e.jsx(y,{className:"w-5 h-5"})," Confirmer via WhatsApp"]})]}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4 mt-8",children:[{icon:g,title:"Horaires",text:"Lundi au Dimanche · 17h à Minuit"},{icon:b,title:"Adresse",text:"4ème étage, Maison Mayaki, Adidogomé"},{icon:j,title:"Contact",text:"+228 97 07 77 77"}].map(t=>e.jsxs("div",{className:"bg-night-mid border border-border rounded-xl p-5 text-center",children:[e.jsx(t.icon,{className:"w-7 h-7 text-tiger-light mx-auto mb-2"}),e.jsx("h4",{className:"font-display text-lg",children:t.title}),e.jsx("p",{className:"text-white/70 text-sm mt-1",children:t.text})]},t.title))})]}),e.jsx("style",{children:`
        .input {
          width: 100%;
          background: var(--night);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.75rem 1rem;
          color: var(--white);
          font-family: var(--font-body);
        }
        .input:focus { outline: none; border-color: var(--tiger); }
      `})]})}function n({label:o,children:i}){return e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"block text-sm text-white/70 mb-1.5",children:o}),i]})}export{M as component};
