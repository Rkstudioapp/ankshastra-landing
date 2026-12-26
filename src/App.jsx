import React from 'react'
import { trackCheckout } from './pixel.js'

const PAYMENT_URL = 'https://superprofile.bio/vp/ankshstraebook'
const img = (name) => `/image/${name}`
const buy = (label = 'હમણાં જ મેળવો – માત્ર ₹૧૯૯') => <a className="btn" href={PAYMENT_URL} onClick={trackCheckout}>{label}<span aria-hidden="true"> ↗</span></a>

const topics = [
  ['૧', 'મૂળાંક, ભાગ્યાંક અને નામાંક', 'જન્મતારીખ અને નામના આધારે અંકોની ગણતરી કેવી રીતે કરવી તે શીખો.'],
  ['૨', '૧થી ૯ અંકોની સમજ', 'દરેક અંક સાથે જોડાયેલી પરંપરાગત વિશેષતાઓ અને અર્થ જાણો.'],
  ['૩', 'લો શુ ગ્રીડ', 'લો શુ ગ્રીડ તૈયાર કરવાની અને તેનું પરંપરાગત અર્થઘટન કરવાની રીત સમજો.'],
  ['૪', 'વર્ષ ૨૦૨૭નું માર્ગદર્શન', 'વ્યક્તિગત વર્ષ, મહિનો અને દિવસની ગણતરી શીખો.'],
  ['૫', 'નામ અને નંબરનું વિશ્લેષણ', 'નામ, મોબાઇલ, ઘર અને વ્યવસાયના અંકો વિશે જાણો.'],
  ['૬', 'ઉદાહરણો અને અભ્યાસપત્રકો', 'નમૂના અભ્યાસ, પ્રશ્નો અને નામ-અંકની ખાસ કાર્યપત્રિકાઓ સાથે પ્રેક્ટિસ કરો.']
]

function Header(){return <header className="site-head"><div className="wrap head-inner"><a className="brand" href="/" aria-label="અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ">અંક <span>શાસ્ત્ર</span></a><a className="head-cta" href={PAYMENT_URL} onClick={trackCheckout}>₹૧૯૯માં મેળવો</a></div></header>}
function Footer(){return <footer className="footer"><div className="wrap footer-grid"><div><div className="brand brand-light">અંક <span>શાસ્ત્ર</span></div><p>અંકશાસ્ત્ર શીખવા માટેની સરળ ગુજરાતી માર્ગદર્શિકા.</p></div><nav className="footer-links" aria-label="કાનૂની માહિતી"><a href="/privacy-policy">ગોપનીયતા નીતિ</a><a href="/terms-and-conditions">નિયમો અને શરતો</a><a href="/refund-policy">પરતફેર નીતિ</a><a href="/disclaimer">અસ્વીકરણ</a></nav></div><div className="wrap foot-note">© {new Date().getFullYear()} અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ. સર્વ હકો અનામત.</div></footer>}
function LegalPage({title,children}){return <><Header/><main className="legal wrap"><a className="back" href="/">← મુખ્ય પાનાં પર પાછા જાઓ</a><p className="eyebrow">મહત્વપૂર્ણ માહિતી</p><h1>{title}</h1>{children}</main><Footer/></>}
function Policy({path}){
 if(path==='/privacy-policy') return <LegalPage title="ગોપનીયતા નીતિ"><p>આ પાનાં દ્વારા અમે સમજાવીએ છીએ કે ખરીદી અને વેબસાઇટ વપરાશ દરમિયાન મળતી માહિતીનો ઉપયોગ કેવી રીતે થઈ શકે છે.</p><h2>માહિતીનો ઉપયોગ</h2><p>ચુકવણી અને ડિજિટલ સામગ્રી પહોંચાડવા માટે તમે ચુકવણી પાનાં પર આપેલી સંપર્ક માહિતીનો ઉપયોગ સંબંધિત સેવા પ્રદાતા કરી શકે છે. આ વેબસાઇટ પર મુલાકાત અને ખરીદી બટનના ઉપયોગનું માપન કરવા માટે મેટા પિક્સેલ સક્રિય છે.</p><h2>માહિતીનું સંરક્ષણ</h2><p>ચુકવણીની પ્રક્રિયા સુરક્ષિત ચુકવણી સેવા દ્વારા થાય છે. કાર્ડ અથવા બેંકની ગુપ્ત માહિતી આ વેબસાઇટ પર સીધી સંગ્રહિત થતી નથી.</p><h2>સંપર્ક</h2><p>ગોપનીયતા સંબંધિત પ્રશ્નો માટે કૃપા કરીને વેચનારનો સંપર્ક કરો: rkdigitalsolutions8@gmail.com.</p></LegalPage>
 if(path==='/terms-and-conditions') return <LegalPage title="નિયમો અને શરતો"><p>આ વેબસાઇટ પરથી ખરીદી કરીને તમે નીચેની શરતો સ્વીકારો છો.</p><h2>ડિજિટલ ઉત્પાદન</h2><p>“અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ” ડિજિટલ ગુજરાતી ઈ-બુક છે. ખરીદી પછી તેની પહોંચાડવાની પ્રક્રિયા ચુકવણી સેવા દ્વારા દર્શાવેલી સૂચનાઓ મુજબ રહેશે.</p><h2>ઉપયોગની મર્યાદા</h2><p>ખરીદેલી ફાઇલ વ્યક્તિગત અભ્યાસ માટે છે. વેચનારની પૂર્વ લેખિત મંજૂરી વિના તેનું પુનર્વેચાણ, જાહેર વિતરણ અથવા વ્યાવસાયિક નકલ કરવી નહીં.</p><h2>સામગ્રીની પ્રકૃતિ</h2><p>આ સામગ્રી પરંપરાગત અંકશાસ્ત્રની માન્યતાઓ પર આધારિત શૈક્ષણિક માર્ગદર્શન છે. કોઈ ચોક્કસ પરિણામની ખાતરી આપવામાં આવતી નથી.</p><h2>સંપર્ક</h2><p>પ્રશ્નો માટે: rkdigitalsolutions8@gmail.com.</p></LegalPage>
 if(path==='/refund-policy') return <LegalPage title="પરતફેર અને રદ કરવાની નીતિ"><p>આ ઉત્પાદન ડિજિટલ ઈ-બુક છે. ખરીદી કરતા પહેલાં ઉત્પાદનનું વર્ણન, તેમાં સમાવિષ્ટ વિષયો અને બોનસની વિગતો ધ્યાનથી વાંચો.</p><h2>ચુકવણી અથવા ડાઉનલોડમાં સમસ્યા</h2><p>ચુકવણી કપાઈ ગઈ હોય પરંતુ ડાઉનલોડ સૂચના ન મળી હોય, અથવા ફાઇલ ખૂલતી ન હોય, તો કૃપા કરીને ચુકવણીનો પુરાવો સાથે વેચનારનો સંપર્ક કરો: rkdigitalsolutions8@gmail.com.</p><h2>પરતફેર અંગે</h2><p>પરતફેર અથવા રદ કરવાની વિનંતી લાગુ કાયદા અને ચુકવણી સેવા તથા વેચનારની જાહેર કરેલી નીતિ અનુસાર તપાસવામાં આવશે. ખરીદી પહેલાં આ નીતિ અને ચુકવણી પાનાંની શરતો વાંચો.</p></LegalPage>
 return <LegalPage title="મહત્વપૂર્ણ અસ્વીકરણ"><p>આ ઈ-બુક પરંપરાગત અંકશાસ્ત્રની માન્યતાઓ અને અભ્યાસ માટેની માહિતી પર આધારિત છે. અંકશાસ્ત્ર વૈજ્ઞાનિક રીતે પ્રમાણિત આગાહી પદ્ધતિ નથી.</p><p>આ સામગ્રી મનોરંજન, અભ્યાસ અને આત્મચિંતન માટે છે. આરોગ્ય, નાણાકીય, કાનૂની, લગ્ન અથવા અન્ય મહત્વપૂર્ણ જીવનનિર્ણયો માત્ર આ માહિતીના આધારે ન લો. જરૂર પડે ત્યારે સંબંધિત લાયકાત ધરાવતા નિષ્ણાતની સલાહ લો.</p><p>વ્યક્તિગત અર્થઘટન અને માન્યતાઓ વ્યક્તિ પ્રમાણે બદલાઈ શકે છે. કોઈ ચોક્કસ પરિણામ, લાભ અથવા સફળતાની ખાતરી આપવામાં આવતી નથી.</p></LegalPage>
}

function App(){
 const path=window.location.pathname.replace(/\/$/,'')
 if(['/privacy-policy','/terms-and-conditions','/refund-policy','/disclaimer'].includes(path)) return <Policy path={path}/>
 return <><div className="announcement">તમારી પોતાની ભાષામાં અંકશાસ્ત્ર શીખવાની શરૂઆત કરો</div><Header/>
 <main>
  <section className="hero"><div className="wrap hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="spark">✦</span> સંપૂર્ણ ગુજરાતી માર્ગદર્શિકા</div><h1>અંકશાસ્ત્રની સમજ મેળવો<br/><em>શૂન્યથી એડવાન્સ સુધી</em></h1><p className="hero-lead">મૂળાંક, ભાગ્યાંક, નામાંક, લો શુ ગ્રીડ અને નામ-નંબરની ગણતરીઓ સરળ રીતે શીખો — ઉદાહરણો અને ખાસ અભ્યાસપત્રકો સાથે.</p><div className="hero-points"><span>✓ સરળ ગુજરાતી સમજણ</span><span>✓ પ્રેક્ટિસ માટે કાર્યપત્રકો</span><span>✓ વર્ષ ૨૦૨૭નું માર્ગદર્શન</span></div><div className="offer-line"><div><small>આજની ખાસ કિંમત</small><strong>₹૧૯૯</strong></div><div className="offer-separator"></div><div><b>સાથે મફત બોનસ</b><span>“જ્યોતિષ જ્ઞાન” ગુજરાતી ઈ-બુક</span></div></div>{buy()}<p className="secure-note">સુરક્ષિત ચુકવણી • ડિજિટલ પહોંચાડવાની સુવિધા</p></div><div className="hero-visual"><div className="visual-glow"></div><img src={img('Gujarati Ebook Combo Offer.webp')} alt="અંક શાસ્ત્ર અને જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુકનો કોમ્બો"/><div
