const H="en-US",Q=()=>{var e;return((e=globalThis.window)==null?void 0:e.Shopify)||globalThis.Shopify||{}},B=(e="USD")=>{const t=String(e||"USD").trim().toUpperCase();try{return new Intl.NumberFormat(H,{style:"currency",currency:t}),t}catch{return"USD"}},$=()=>{var e;return B((e=Q().currency)==null?void 0:e.active)},V=(e=$())=>{var n;const t=Q().locale;return e==="MYR"?"en-MY":t||((n=globalThis.navigator)==null?void 0:n.language)||H},U=(e,t=$(),{compact:n=!1,stripTrailingZeros:r=!1}={})=>{if(e==null||e==="")return"";const o=Number(e);if(!Number.isFinite(o))return"";const c=B(t),d=V(c),i={style:"currency",currency:c};r&&Number.isInteger(o)&&(i.minimumFractionDigits=0,i.maximumFractionDigits=0);const s=new Intl.NumberFormat(d,i).format(o);return n?s.replace(/\s+/g,"").trim():s},Y=e=>U(e,$(),{compact:!0,stripTrailingZeros:!0});function ee(e,t){var b,m,f,l;const n=(m=(b=e.images)==null?void 0:b[0])==null?void 0:m.src,r=(l=(f=e.images)==null?void 0:f[1])==null?void 0:l.src,o=(e.variants||[]).map(a=>({name:a.option2||a.title,id:String(a.id),available:!!a.available})).filter((a,_,v)=>a.name&&v.findIndex(w=>w.name===a.name)===_),c=`/products/${e.handle}`,d=J(e),i=te(e),s=re(e),g=ne(e,t);return{id:e.id,title:e.title,handle:e.handle,price:Y(e.price),compare_at_price:Y(e.compare_at_price),available:!!e.available,description:i,url:c,rating:s,swatches:g,sizes:o,featuredImage:n,secondaryImage:r,badges:d}}function J(e){var n,r,o,c,d,i,s,g,h,b,m,f,l,a,_,v,w,T,k;const t=[];try{const u=((o=(r=(n=e.variants)==null?void 0:n.edges)==null?void 0:r[0])==null?void 0:o.node)||((c=e.variants)==null?void 0:c[0]);if((u==null?void 0:u.compare_at_price)>0||parseFloat(((d=u==null?void 0:u.compareAtPrice)==null?void 0:d.amount)||"0")>0){const y=u.compare_at_price||parseFloat(((i=u==null?void 0:u.compareAtPrice)==null?void 0:i.amount)||"0"),F=parseFloat(((s=u==null?void 0:u.price)==null?void 0:s.amount)||"0")||u.price,P=Math.floor((y-F)/y*100),E=Math.floor(P/5)*5;E>=5&&t.push({type:"sale_percentage",text:`-${E}%`,variant:"dark"})}const C=((b=(h=(g=e.metafields)==null?void 0:g.custom)==null?void 0:h.sale_badge)==null?void 0:b.value)||((l=(f=(m=e.metafields)==null?void 0:m.find)==null?void 0:f.call(m,y=>(y==null?void 0:y.key)==="sale_badge"))==null?void 0:l.value);C!=null&&C.text&&t.push({type:"sale_custom",text:C.text,variant:(C.variant||"dark").toLowerCase()});const S=((v=(_=(a=e.metafields)==null?void 0:a.custom)==null?void 0:_.secondary_sale_badge)==null?void 0:v.value)||((k=(T=(w=e.metafields)==null?void 0:w.find)==null?void 0:T.call(w,y=>(y==null?void 0:y.key)==="secondary_sale_badge"))==null?void 0:k.value);S!=null&&S.text&&t.push({type:"sale_secondary",text:S.text,variant:(S.variant||"dark").toLowerCase()})}catch(u){return console.warn("Error generating badges:",u),[]}return t}function te(e){var t,n;try{const r=(t=e.metafields)==null?void 0:t.custom;return(n=r==null?void 0:r.short_description)==null?void 0:n.value}catch(r){return console.warn("Error extracting description:",r),e.body_html||e.description||null}}function re(e){var t,n;try{const r=(t=e.metafields)==null?void 0:t.reviews;return((n=r==null?void 0:r.rating)==null?void 0:n.value)||""}catch(r){return console.warn("Error extracting rating:",r),""}}function ne(e,t){var n,r,o,c,d,i,s,g,h,b,m,f,l,a,_,v,w,T,k,u,C,S,y,F,P,E,I,j,D,N,z,R;try{if(!((n=t==null?void 0:t.products)!=null&&n.length))return[];const x=t.products,L=[];for(const p of x){const A=ae(p);if(!A)continue;const O=se(p);if(!O)continue;const M=(c=(o=(r=p.images)==null?void 0:r.nodes)==null?void 0:o[0])==null?void 0:c.url,q=(s=(i=(d=p.images)==null?void 0:d.nodes)==null?void 0:i[1])==null?void 0:s.url,W=ce(p),X=p.id.split("/").pop()===String(e.id),Z=ie(A),K=J(p);L.push({productId:p.id.split("/").pop(),title:O,url:`/products/${p.handle}`,active:X,image:M?G(M):null,secondaryImage:q?G(q):null,sizes:W,colors:Z,badges:K,price:U((f=(m=(b=(h=(g=p.variants)==null?void 0:g.edges)==null?void 0:h[0])==null?void 0:b.node)==null?void 0:m.price)==null?void 0:f.amount,(w=(v=(_=(a=(l=p.variants)==null?void 0:l.edges)==null?void 0:a[0])==null?void 0:_.node)==null?void 0:v.price)==null?void 0:w.currencyCode),compareAtPrice:(S=(C=(u=(k=(T=p.variants)==null?void 0:T.edges)==null?void 0:k[0])==null?void 0:u.node)==null?void 0:C.compareAtPrice)!=null&&S.amount?U((I=(E=(P=(F=(y=p.variants)==null?void 0:y.edges)==null?void 0:F[0])==null?void 0:P.node)==null?void 0:E.compareAtPrice)==null?void 0:I.amount,(R=(z=(N=(D=(j=p.variants)==null?void 0:j.edges)==null?void 0:D[0])==null?void 0:N.node)==null?void 0:z.compareAtPrice)==null?void 0:R.currencyCode):null})}return L.sort((p,A)=>p.active&&!A.active?-1:!p.active&&A.active?1:0),L}catch(x){return console.warn("Error generating swatches:",x),[]}}function oe(e,t){var n;try{const r=(n=e.metafields)==null?void 0:n.find(o=>o.key===t);return r==null?void 0:r.value}catch{return null}}function ae(e){var t;try{const n=oe(e,"colour_codes");if(n)return n;const r=(t=e.tags)==null?void 0:t.find(o=>o.toLowerCase().includes("colour:"));return r?r.toLowerCase().replace("colour:","").trim():null}catch{return null}}function se(e){var t,n,r;try{const o=(r=(n=(t=e.variants)==null?void 0:t.edges)==null?void 0:n[0])==null?void 0:r.node;if(o!=null&&o.title){const c=o.title.split(" / ");if(c.length>1)return c[0]}return e.title}catch{return e.title||""}}function ce(e){var t;try{const n=((t=e.variants)==null?void 0:t.edges)||[],r=[],o=new Set;for(const c of n){const d=c.node,i=d.title.split(" / "),s=i.length>1?i[1]:i[0];s&&!o.has(s)&&(r.push({name:s,id:d.id.split("/").pop(),available:d.availableForSale}),o.add(s))}return r}catch{return[]}}function ie(e){try{if(!e)return{};if(e.includes("|")){const t=e.split("|");return{primary:t[0],secondary:t[1]}}else return{primary:e}}catch{return{}}}function G(e){try{if(e&&!e.includes("width=")){const t=e.includes("?")?"&":"?";return`${e}${t}width=600`}return e}catch{return e}}function ue(e,t){return e.map(n=>{const r=t?t[n.id]:{};return ee(n,r)})}async function de(e,t){const n=e.reduce((c,d)=>{const i=d.tags.find(s=>s.startsWith("Stitch-"));return i&&(c[d.id]=i.toLowerCase()),c},{}),r=t.getPlatformConfiguration().storefrontAPI;return Object.keys(n).length===0?{}:await le(n,r.accessToken,r.myShopifyDomain)}async function le(e,t,n){const r=`https://${n}/api/2024-04/graphql.json`,o=[...new Set(Object.values(e))],c=[{key:"short_description",namespace:"custom"},{key:"sale_badge",namespace:"custom"},{key:"secondary_sale_badge",namespace:"custom"},{key:"rating",namespace:"reviews"},{key:"swatches_heading",namespace:"custom"},{key:"colour_codes",namespace:"custom"}],i=`
    query {
      ${o.map((s,g)=>`
    collection${g}: collection(handle: "${s}") {
      handle
      title
      products(first: 100) {
        nodes {
          id
          title
          handle
          tags
          availableForSale
          images(first: 2) {
            nodes {
              url
              altText
            }
          }
          metafields(identifiers: [${c.map(h=>`{namespace: "${h.namespace}", key: "${h.key}"}`).join(",")}]
          ) {
            key
            value
            reference {
              ... on Metaobject {
                id
                type
                fields {
                  key
                  value
                }
              }
            }
          }
          variants(first: 20) {
            edges {
              node {
                id
                availableForSale
                title
                price {
                  amount
                }
                compareAtPrice {
                  amount
                }
                image {
                  url
                }
              }
            }
          }
        }
      }
    }
  `).join(`
`)}
    }
  `;try{const g=await(await fetch(r,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":t},body:JSON.stringify({query:i})})).json();g.errors&&console.warn("GraphQL errors:",g.errors),g.data&&Object.keys(g.data).forEach(m=>{const f=g.data[m];f&&f.products&&f.products.nodes&&f.products.nodes.forEach(l=>{l.metafields&&l.metafields.forEach(a=>{if(a&&a.reference&&a.reference.fields){const _={id:a.reference.id,type:a.reference.type};a.reference.fields.forEach(v=>{_[v.key]=v.value}),a.value=_,a.getField=v=>a.value[v]||null}})})});const h={};o.forEach((m,f)=>{const l=g.data[`collection${f}`];l&&(h[m]=l)});const b={};return Object.entries(e).forEach(([m,f])=>{const l=h[f];l&&(b[m]={title:l.title,handle:l.handle,products:l.products.nodes})}),b}catch(s){return console.warn("Error getting stitched product details:",s),{}}}export{Y as f,de as g,ue as n};
