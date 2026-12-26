import React from 'react'
import { trackCheckout } from './pixel.js'
const PAYMENT_URL = 'https://superprofile.bio/vp/ankshstraebook'
const img = (name) => `/image/${name}`
function BuyButton({children='હમણાં જ ખરીદો – ₹199'}) {
  return <a className="btn" href={PAYMENT_URL} onClick={trackCheckout}>{children}<span> →</span></a>
}
const topics = [
 ['🔢','મૂળાંક, ભાગ્યાંક અને નામાંક','તમારી જન્મતારીખ અને નામના અંકોની ગણતરી શીખો.'],
 ['🪐','1 થી 9 અંકોની સમજ','દરેક અંક સાથે જોડાયેલી પરંપરાગત વિશેષતાઓ જાણો.'],
 ['▦','Lo Shu Grid','Lo Shu Grid તૈયાર કરવું અને તેનું પરંપરાગત વિશ્લેષણ શીખો.'],
 ['📅','Personal Year 2027','Personal Year, Personal Month અને Personal Day ની ગણતરી.'],
 ['✍️','નામ અને નંબરનું વિશ્લેષણ','નામ, મોબાઇલ, ઘર અને બિઝનેસ નંબર અંગેની માહિતી.'],
 ['📖','Case Study અને Worksheets','ઉદાહરણો, પ્રેક્ટિસ પ્રશ્નો અને Name-Number Worksheets.']
]
function App(){
 return <main>
  <div className="topbar">ગુજરાતી ભાષામાં શીખો • Beginner થી Advanced સુધી</div>
  <header className="hero wrap">
   <div className="hero-copy">
    <div className="eyebrow">ગુજરાતી NUMEROLOGY LEARNING GUIDE</div>
    <h1>અંક શાસ્ત્ર <em>સંપૂર્ણ ગાઈડ</em></h1>
    <p className="lead">શૂન્યથી એડવાન્સ સુધી અંકશાસ્ત્ર શીખો — સરળ સમજણ, પ્રેક્ટિકલ ઉદાહરણો અને ખાસ વર્કશીટ સાથે.</p>
    <div className="pills"><span>✓ સરળ ગુજરાતી</span><span>✓ પ્રેક્ટિસ વર્કશીટ</span><span>✓ 2027 ગાઈડ</span></div>
    <div className="price-line"><strong>₹199</strong><del>₹499</del><span>+ FREE BONUS EBOOK</span></div>
    <BuyButton/>
    <small className="secure">સુરક્ષિત ચુકવણી • ડિજિટલ ડિલિવરી</small>
   </div>
   <div className="hero-art"><img src={img('Gujarati Ebook Combo Offer.webp')} alt="અંકશાસ્ત્ર અને જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુક કોમ્બો" /></div>
  </header>
  <section className="trust wrap"><div><b>01</b><span>મૂળભૂતથી શરૂઆત</span></div><div><b>02</b><span>પ્રેક્ટિકલ ગણતરીઓ</span></div><div><b>03</b><span>વર્કશીટ સાથે અભ્યાસ</span></div></section>
  <section className="section wrap">
   <div className="section-head"><span className="eyebrow">WHAT YOU WILL LEARN</span><h2>આ ગાઈડમાં શું શીખશો?</h2><p>અંકશાસ્ત્રના મુખ્ય વિષયો એક જ જગ્યાએ, સરળ ગુજરાતી ભાષામાં.</p></div>
   <div className="topic-grid">{topics.map(([icon,title,desc])=><article className="topic" key={title}><div className="topic-icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
   <div className="visual-row"><img src={img('Ornate Golden Lo Shu Magic Square.webp')} alt="Lo Shu Grid" /><div><span className="eyebrow">PRACTICAL LEARNING</span><h2>માત્ર વાંચો નહીં — જાતે પ્રેક્ટિસ પણ કરો</h2><p>ગણતરીઓ સમજવા, ઉદાહરણો ઉકેલવા અને શીખેલી બાબતોનો અભ્યાસ કરવા માટે ગાઈડમાં પ્રેક્ટિસ પ્રશ્નો અને ખાસ વર્કશીટ્સ સામેલ છે.</p></div></div>
   <div className="visual-row reverse"><img src={img('Mystical 2027 Numerology Desk Scene.webp')} alt="2027 Personal Year planner" /><div><span className="eyebrow">2027 SPECIAL SECTION</span><h2>2027 Personal Year ગાઈડ</h2><p>Personal Year સાથે Personal Month અને Personal Day ની ગણતરી સમજવા માટે ખાસ વિભાગ.</p></div></div>
  </section>
  <section className="bonus">
   <div className="wrap bonus-inner"><div><span className="eyebrow">SPECIAL FREE BONUS</span><h2>સાથે મેળવો બીજી ગુજરાતી ઈ-બુક પણ!</h2><h3>📗 જ્યોતિષ જ્ઞાન</h3><p>અંક શાસ્ત્ર ગાઈડની ખરીદી સાથે જ્યોતિષ શીખવા માટેની ગુજરાતી ઈ-બુક પણ FREE બોનસ તરીકે મેળવો.</p><div className="bonus-value">FREE BONUS <b>₹499</b> દર્શાવેલ કિંમત</div></div><img src={img('Gujarati Ebook Combo Offer.webp')} alt="અંક શાસ્ત્ર સાથે જ્યોતિષ જ્ઞાન બોનસ" /></div>
  </section>
  <section className="section wrap">
   <div className="section-head"><span className="eyebrow">THE COMPLETE BUNDLE</span><h2>તમારા ઓર્ડરમાં શું મળશે?</h2></div>
   <div className="bundle"><div className="bundle-item"><img src={img('Gujarati Numerology Guidebook Cover.webp')} alt="અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ કવર"/><div><h3>અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ</h3><p>મુખ્ય ગુજરાતી ઈ-બુક</p></div><b>Included</b></div><div className="bundle-item"><img src={img('Premium Numerology Guide Bundle.webp')} alt="જ્યોતિષ જ્ઞાન બોનસ"/><div><h3>જ્યોતિષ જ્ઞાન</h3><p>FREE બોનસ ઈ-બુક</p></div><b className="free">FREE</b></div><div className="total"><span>આજની ખાસ કિંમત</span><strong>માત્ર ₹199</strong><BuyButton/></div></div>
  </section>
  <section className="faq-section"><div className="wrap"><div className="section-head"><span className="eyebrow">QUICK DETAILS</span><h2>ખરીદી વિશે જાણો</h2></div><div className="faq"><details><summary>શું આ ઈ-બુક ગુજરાતી ભાષામાં છે?</summary><p>હા, અંક શાસ્ત્રની ગાઈડ ગુજરાતી ભાષામાં તૈયાર કરવામાં આવી છે.</p></details><details><summary>શું જ્યોતિષ જ્ઞાન ઈ-બુક પણ મળશે?</summary><p>હા, આ ઓફર સાથે જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુક FREE બોનસ તરીકે સામેલ છે.</p></details><details><summary>ચુકવણી કેવી રીતે કરવી?</summary><p>ખરીદી બટન પર ક્લિક કરીને SuperProfile પેમેન્ટ પેજ પર ઉપલબ્ધ ચુકવણી વિકલ્પ પસંદ કરો.</p></details><details><summary>ચુકવણી પછી ઈ-બુક્સ કેવી રીતે મળશે?</summary><p>ચુકવણી સફળ થયા પછી SuperProfile દ્વારા આપવામાં આવતી ઈમેઇલ અથવા મોબાઇલ ડિલિવરી સૂચનાઓ અનુસરો.</p></details></div></div></section>
  <section className="final-cta wrap"><span className="eyebrow">START LEARNING TODAY</span><h2>અંકશાસ્ત્ર અને જ્યોતિષનું જ્ઞાન — એક જ કોમ્બોમાં</h2><p>મુખ્ય ઈ-બુક સાથે FREE બોનસ ઈ-બુક પણ મેળવો.</p><div className="final-price">₹199</div><BuyButton>હમણાં જ ખરીદો</BuyButton><small>ચુકવણી SuperProfile પર પૂર્ણ થશે.</small></section>
  <footer><div className="wrap"><b>અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ</b><p>આ સામગ્રી પરંપરાગત અંકશાસ્ત્ર અને જ્યોતિષની માન્યતાઓ પર આધારિત શૈક્ષણિક માહિતી છે. આ પદ્ધતિઓ વૈજ્ઞાનિક રીતે પ્રમાણિત નથી અને કોઈ ચોક્કસ પરિણામની ખાતરી આપતી નથી. આરોગ્ય, નાણાકીય, કાનૂની અથવા સંબંધિત મહત્વપૂર્ણ નિર્ણયો માત્ર આ માહિતીના આધારે ન લો; યોગ્ય નિષ્ણાતની સલાહ લો.</p><small>© {new Date().getFullYear()} • All rights reserved.</small></div></footer>
 </main>
}
export default App
