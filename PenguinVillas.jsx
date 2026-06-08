import { useState, useEffect } from "react";

export default function PenguinVillas() {
  const [activeNav, setActiveNav] = useState("Home");
  const [slideStart, setSlideStart] = useState(0);
  const [reviewSlide, setReviewSlide] = useState(0);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      *{box-sizing:border-box;margin:0;padding:0;}
      @keyframes heroZoom{from{transform:scale(1)}to{transform:scale(1.06)}}
      @keyframes slideLeft{from{opacity:0;transform:translateX(-50px)}to{opacity:1;transform:translateX(0)}}
      @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
      @keyframes panelIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      @keyframes fadeLine{from{opacity:0;width:0}to{opacity:1;width:48px}}
      .hero-bg{animation:heroZoom 12s ease forwards;}
      .h1{animation:slideLeft 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s both;}
      .h-sub{animation:slideLeft 0.9s cubic-bezier(0.16,1,0.3,1) 0s both;}
      .h-btn{animation:slideLeft 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s both;}
      .h-panel{animation:panelIn 1s cubic-bezier(0.16,1,0.3,1) 0.45s both;}
      .h-socbar{animation:slideUp 0.7s ease 0.5s both;}
      .villa-card{transition:transform 0.38s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.38s ease;cursor:pointer;}
      .villa-card:hover{transform:translateY(-10px);box-shadow:0 24px 48px rgba(0,0,0,0.14);}
      .villa-card:hover .vimg{transform:scale(1.07);}
      .vimg{transition:transform 0.5s ease;}
      .loc-card{transition:transform 0.3s ease,box-shadow 0.3s ease;cursor:pointer;overflow:hidden;}
      .loc-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,0.2);}
      .loc-card:hover .loc-img{transform:scale(1.06);}
      .loc-img{transition:transform 0.5s ease;}
      .nav-link{transition:color 0.2s ease;cursor:pointer;}
      .nav-link:hover{color:#F5C518!important;}
      .wa-btn{transition:all 0.22s ease;}
      .wa-btn:hover{background:#e6b800!important;transform:translateY(-1px);box-shadow:0 6px 20px rgba(245,197,24,0.45);}
      .book-hero-btn{transition:all 0.22s ease;}
      .book-hero-btn:hover{background:#e6b800!important;transform:scale(1.04);}
      .arrow-btn{transition:all 0.22s ease;cursor:pointer;border:none;}
      .arrow-btn:hover{background:#F5C518!important;color:#1a1a1a!important;transform:scale(1.08);}
      .soc-icon{transition:all 0.2s ease;cursor:pointer;}
      .soc-icon:hover{background:#F5C518!important;border-color:#F5C518!important;color:#1a1a1a!important;transform:translateY(-2px);}
      .loc-thumb{transition:transform 0.2s ease;cursor:pointer;}
      .loc-thumb:hover{transform:scale(1.12);}
      .airbnb-book-btn{transition:all 0.2s ease;cursor:pointer;}
      .airbnb-book-btn:hover{background:#e6b800!important;transform:scale(1.03);}
      .review-card{transition:transform 0.35s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.35s ease;}
      .review-card:hover{transform:translateY(-8px) scale(1.01);box-shadow:0 20px 44px rgba(0,0,0,0.13);}
      @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
      @keyframes marquee-rev{0%{transform:translateX(-50%)}100%{transform:translateX(0)}}
      .marquee-track{display:flex;width:max-content;animation:marquee 48s linear infinite;}
      .marquee-track-rev{display:flex;width:max-content;animation:marquee-rev 48s linear infinite;}
      .marquee-track:hover,.marquee-track-rev:hover{animation-play-state:paused;}
      ::-webkit-scrollbar{width:4px;}
      ::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:2px;}
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(link); document.head.removeChild(style); };
  }, []);

  const navLinks = ["Home","About","Weligama","Mirissa","Reviews","Contact"];
  const Y = "#F5C518";
  const DARK = "#1A1A1A";

  const villas = [
    {
      name:"Weligama Beach House",
      loc:"Weligama, Sri Lanka",
      price:"$185",
      rating:"4.97",
      reviews:142,
      beds:4,
      img:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=700&q=80",
      tag:"Sea View"
    },
    {
      name:"Mirissa Cliff Villa",
      loc:"Mirissa, Sri Lanka",
      price:"$225",
      rating:"4.95",
      reviews:98,
      beds:5,
      img:"https://images.unsplash.com/photo-1540541338287-41700207dee6?w=700&q=80",
      tag:"Pool Villa"
    },
    {
      name:"Coral Nest Retreat",
      loc:"Mirissa, Sri Lanka",
      price:"$160",
      rating:"4.92",
      reviews:76,
      beds:3,
      img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=80",
      tag:"Beachfront"
    },
    {
      name:"Palm Tree Haven",
      loc:"Weligama, Sri Lanka",
      price:"$210",
      rating:"4.96",
      reviews:115,
      beds:4,
      img:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=700&q=80",
      tag:"Garden Villa"
    }
  ];

  const visibleVillas = villas.slice(slideStart, slideStart + 3);

  const prevSlide = () => setSlideStart(s => Math.max(0, s - 1));
  const nextSlide = () => setSlideStart(s => Math.min(villas.length - 3, s + 1));

  const reviews = [
    {
      name:"Sarah M.", country:"🇬🇧 UK", villa:"Weligama Beach House", rating:5, date:"March 2025",
      text:"Absolute dream villa! Woke up to the sound of waves every morning. The team was incredibly welcoming and the views were jaw-dropping. Already planning to return!",
      avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80"
    },
    {
      name:"Luca R.", country:"🇮🇹 Italy", villa:"Mirissa Cliff Villa", rating:5, date:"January 2025",
      text:"The pool overlooking the ocean at sunset is something I will never forget. Pristine, private, and utterly luxurious. Five stars doesn't feel like enough.",
      avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80"
    },
    {
      name:"Priya K.", country:"🇮🇳 India", villa:"Coral Nest Retreat", rating:5, date:"February 2025",
      text:"We loved every detail — from the handmade decor to the fresh tropical breakfast. Penguin Villas really sets the bar for boutique stays in Sri Lanka.",
      avatar:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80"
    },
    {
      name:"James T.", country:"🇦🇺 Australia", villa:"Palm Tree Haven", rating:5, date:"April 2025",
      text:"Hidden gem! The garden villa felt like our own private resort. Staff went above and beyond to arrange a whale watching trip for us. Unforgettable experience.",
      avatar:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80"
    },
    {
      name:"Hana W.", country:"🇩🇪 Germany", villa:"Weligama Beach House", rating:5, date:"December 2024",
      text:"Surfing in the morning, fresh fish on the terrace at night — this is paradise. The villa is even more stunning than the photos suggest. 10/10!",
      avatar:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80"
    },
    {
      name:"Carlos V.", country:"🇪🇸 Spain", villa:"Mirissa Cliff Villa", rating:5, date:"November 2024",
      text:"The most romantic getaway imaginable. Watched whales from the villa terrace — our honeymoon couldn't have been more perfect. Thank you, Penguin Villas!",
      avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80"
    },
    {
      name:"Emma L.", country:"🇨🇦 Canada", villa:"Coral Nest Retreat", rating:5, date:"May 2025",
      text:"We were three couples and the villa had plenty of space for everyone. Beach access was incredible and the nights were so peaceful. Would book again instantly.",
      avatar:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&q=80"
    },
    {
      name:"Rin T.", country:"🇯🇵 Japan", villa:"Palm Tree Haven", rating:5, date:"June 2025",
      text:"Breathtaking greenery, spotless rooms, and the kindest hosts we've ever encountered. Sri Lanka won our hearts — Penguin Villas sealed the deal.",
      avatar:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=120&q=80"
    }
  ];

  const renderStars = (n) => Array.from({length:5},(_,i)=>(
    <span key={i} style={{color: i < n ? "#F5C518" : "#E0E0E0", fontSize:"15px"}}>★</span>
  ));

  // Duplicate for seamless infinite scroll
  const row1 = [...reviews.slice(0,4), ...reviews.slice(0,4)];
  const row2 = [...reviews.slice(4), ...reviews.slice(4)];

  return (
    <div style={{fontFamily:"'Plus Jakarta Sans', sans-serif", background:"#fff", color:DARK, overflowX:"hidden"}}>

      {/* ══ NAVBAR ══ */}
      <nav style={{position:"absolute",top:0,left:0,right:0,zIndex:100,padding:"22px 48px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        {/* Logo */}
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <div style={{width:"48px",height:"48px",background:"#fff",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",boxShadow:"0 2px 12px rgba(0,0,0,0.15)"}}>
            🐧
          </div>
          <div>
            <div style={{fontSize:"13px",fontWeight:"700",letterSpacing:"0.22em",color:"#fff",lineHeight:1.1}}>PENGUIN</div>
            <div style={{fontSize:"10px",fontWeight:"400",letterSpacing:"0.18em",color:"rgba(255,255,255,0.65)",lineHeight:1.1}}>VILLAS</div>
          </div>
        </div>

        {/* Links */}
        <div style={{display:"flex",gap:"36px"}}>
          {navLinks.map(l=>(
            <span key={l} className="nav-link" onClick={()=>setActiveNav(l)}
              style={{fontSize:"14px",fontWeight:activeNav===l?"600":"400",color:activeNav===l?Y:"rgba(255,255,255,0.85)",letterSpacing:"0.02em"}}>
              {l}
            </span>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <button className="wa-btn" style={{padding:"11px 26px",borderRadius:"100px",background:Y,border:"none",fontSize:"13px",fontWeight:"700",color:DARK,cursor:"pointer",letterSpacing:"0.04em",display:"flex",alignItems:"center",gap:"6px"}}>
          <span style={{fontSize:"15px"}}>💬</span> WhatsApp
        </button>
      </nav>

      {/* ══ HERO ══ */}
      <div style={{position:"relative",height:"90vh",minHeight:"620px",overflow:"hidden"}}>
        {/* BG Image */}
        <img className="hero-bg"
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80"
          alt="Villa"
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transformOrigin:"center center"}}
        />
        {/* Dark gradient overlay */}
        <div style={{position:"absolute",inset:0,background:"linear-gradient(105deg, rgba(15,12,8,0.82) 0%, rgba(15,12,8,0.55) 55%, rgba(15,12,8,0.25) 100%)"}} />
        {/* Bottom fade */}
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:"180px",background:"linear-gradient(transparent,#fff)"}} />

        {/* Text Content */}
        <div style={{position:"relative",zIndex:2,height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"0 60px",paddingTop:"80px"}}>
          <p className="h-sub" style={{fontSize:"15px",color:"rgba(255,255,255,0.72)",marginBottom:"14px",fontStyle:"italic",fontWeight:"400",letterSpacing:"0.04em"}}>
            Curated Villas For Travelers With Taste.
          </p>
          <h1 className="h1" style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(62px,8.5vw,115px)",lineHeight:"0.93",color:"#fff",letterSpacing:"0.03em",maxWidth:"720px",margin:"0 0 34px"}}>
            YOUR PRIVATE<br/>PARADISE,<br/>WHEREVER<br/>YOU WANDER
          </h1>
          <button className="h-btn book-hero-btn" style={{display:"inline-flex",alignItems:"center",gap:"8px",padding:"16px 38px",borderRadius:"100px",background:Y,border:"none",fontSize:"15px",fontWeight:"700",color:DARK,cursor:"pointer",letterSpacing:"0.04em",width:"fit-content",boxShadow:"0 8px 28px rgba(245,197,24,0.4)"}}>
            Book a Villa
          </button>
        </div>

        {/* Locations Panel — bottom right */}
        <div className="h-panel" style={{position:"absolute",bottom:"60px",right:"48px",zIndex:3,background:"rgba(255,255,255,0.97)",backdropFilter:"blur(20px)",borderRadius:"22px",padding:"20px 24px",minWidth:"290px",boxShadow:"0 12px 40px rgba(0,0,0,0.18)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
            <span style={{fontSize:"14px",fontWeight:"700",color:DARK}}>Locations near us</span>
            <span style={{fontSize:"15px",color:Y,cursor:"pointer",fontWeight:"700"}}>→</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
            <div style={{display:"flex"}}>
              {[
                "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=120&q=80",
                "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=120&q=80",
                "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=120&q=80"
              ].map((src,i)=>(
                <div key={i} className="loc-thumb" style={{width:"44px",height:"44px",borderRadius:"50%",overflow:"hidden",border:"2.5px solid #fff",marginLeft:i>0?"-12px":"0",zIndex:3-i,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
                  <img src={src} style={{width:"100%",height:"100%",objectFit:"cover"}} alt="" />
                </div>
              ))}
            </div>
            <div>
              <div style={{fontSize:"14px",fontWeight:"700",color:DARK}}>Awesome Places</div>
              <div style={{fontSize:"11px",color:"#999",marginTop:"2px"}}>Weligama & Mirissa, SL</div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ SOCIAL BAR ══ */}
      <div className="h-socbar" style={{padding:"18px 60px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid #EBEBEB",background:"#fff"}}>
        <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
          <div style={{padding:"8px 18px",borderRadius:"100px",border:"1px solid #E0E0E0",fontSize:"13px",fontWeight:"600",color:DARK,display:"flex",alignItems:"center",gap:"8px"}}>
            Follow Us
          </div>
          <div style={{display:"flex",gap:"8px"}}>
            {[{icon:"f",label:"Facebook"},{icon:"ig",label:"Instagram"},{icon:"✕",label:"Twitter"}].map((s,i)=>(
              <button key={i} className="soc-icon" title={s.label} style={{width:"38px",height:"38px",borderRadius:"50%",border:"1px solid #E0E0E0",background:"#fff",fontSize:"13px",fontWeight:"700",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#555"}}>
                {s.icon==="ig"?"◎":s.icon}
              </button>
            ))}
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <span style={{fontSize:"13px",color:"#AAA",fontWeight:"400"}}>Also bookable on</span>
          <span style={{fontSize:"23px",fontWeight:"800",color:"#FF5A5F",letterSpacing:"-0.5px"}}>airbnb</span>
        </div>
      </div>

      {/* ══ VILLAS SECTION ══ */}
      <div style={{padding:"64px 60px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"44px"}}>
          <div>
            <h2 style={{fontSize:"34px",fontWeight:"700",marginBottom:"6px",letterSpacing:"-0.3px"}}>Our Villa / Hotel Chain</h2>
            <p style={{fontSize:"15px",color:"#999",fontStyle:"italic",fontWeight:"400"}}>"Stay Different. Live Unforgettable."</p>
          </div>
          <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
            <div style={{fontSize:"13px",color:"#BBB",marginRight:"4px"}}>{slideStart+1}–{Math.min(slideStart+3,villas.length)} of {villas.length}</div>
            <button className="arrow-btn" onClick={prevSlide} disabled={slideStart===0}
              style={{width:"48px",height:"48px",borderRadius:"50%",background:slideStart===0?"#F0F0F0":DARK,color:slideStart===0?"#CCC":"#fff",fontSize:"17px",display:"flex",alignItems:"center",justifyContent:"center",opacity:slideStart===0?0.5:1}}>
              ←
            </button>
            <button className="arrow-btn" onClick={nextSlide} disabled={slideStart>=villas.length-3}
              style={{width:"48px",height:"48px",borderRadius:"50%",background:slideStart>=villas.length-3?"#F0F0F0":DARK,color:slideStart>=villas.length-3?"#CCC":"#fff",fontSize:"17px",display:"flex",alignItems:"center",justifyContent:"center",opacity:slideStart>=villas.length-3?0.5:1}}>
              →
            </button>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"}}>
          {visibleVillas.map((v,i)=>(
            <div key={v.name+i} className="villa-card" style={{borderRadius:"20px",overflow:"hidden",background:"#fff",boxShadow:"0 4px 24px rgba(0,0,0,0.07)",border:"1px solid #F0F0F0"}}>
              <div style={{height:"218px",overflow:"hidden",position:"relative"}}>
                <img src={v.img} alt={v.name} className="vimg" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
                <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.45) 0%,transparent 55%)"}} />
                <div style={{position:"absolute",top:"14px",left:"14px",background:Y,padding:"4px 11px",borderRadius:"100px",fontSize:"11px",fontWeight:"700",color:DARK}}>
                  {v.tag}
                </div>
                <div style={{position:"absolute",top:"14px",right:"14px",background:"rgba(0,0,0,0.55)",backdropFilter:"blur(6px)",padding:"4px 11px",borderRadius:"100px",fontSize:"12px",color:"#fff",fontWeight:"600"}}>
                  ★ {v.rating}
                </div>
              </div>
              <div style={{padding:"20px 22px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
                  <div>
                    <div style={{fontSize:"17px",fontWeight:"700",marginBottom:"4px",letterSpacing:"-0.2px"}}>{v.name}</div>
                    <div style={{fontSize:"12px",color:"#999"}}>📍 {v.loc}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:"18px",fontWeight:"800",color:DARK}}>{v.price}</div>
                    <div style={{fontSize:"11px",color:"#BBB"}}>/ night</div>
                  </div>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:"14px",borderTop:"1px solid #F5F5F5"}}>
                  <span style={{fontSize:"12px",color:"#999"}}>🛏 {v.beds} beds · {v.reviews} reviews</span>
                  <button className="airbnb-book-btn" style={{padding:"9px 20px",borderRadius:"100px",background:Y,border:"none",fontSize:"12px",fontWeight:"700",color:DARK,letterSpacing:"0.02em"}}>
                    Book on Airbnb
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ LOCATIONS SECTION ══ */}
      <div style={{padding:"0 60px 72px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"32px"}}>
          <div>
            <div style={{fontSize:"12px",fontWeight:"700",letterSpacing:"0.18em",color:Y,marginBottom:"8px"}}>OUR DESTINATIONS</div>
            <h2 style={{fontSize:"34px",fontWeight:"700",letterSpacing:"-0.3px"}}>Pick Your Paradise</h2>
          </div>
          <span style={{fontSize:"14px",fontWeight:"600",color:"#AAA",cursor:"pointer"}}>View all locations →</span>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"22px"}}>
          {[
            {
              name:"Weligama",
              tagline:"Ride the waves. Sip fresh coconuts. Stay in style.",
              villas:2,
              img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
              bg:"rgba(0,0,0,0.5)"
            },
            {
              name:"Mirissa",
              tagline:"Whale watching, starlit beaches & total seclusion.",
              villas:2,
              img:"https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=900&q=80",
              bg:"rgba(0,0,0,0.45)"
            }
          ].map((loc,i)=>(
            <div key={i} className="loc-card" style={{position:"relative",height:"300px",borderRadius:"22px"}}>
              <img src={loc.img} alt={loc.name} className="loc-img" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} />
              <div style={{position:"absolute",inset:0,background:`linear-gradient(to top, ${loc.bg} 0%, transparent 50%)`,borderRadius:"22px"}} />
              <div style={{position:"absolute",bottom:"26px",left:"28px",right:"28px",zIndex:2}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"52px",color:"#fff",letterSpacing:"0.04em",lineHeight:1,marginBottom:"4px"}}>{loc.name}</div>
                <div style={{fontSize:"13px",color:"rgba(255,255,255,0.78)",marginBottom:"16px",fontWeight:"400"}}>{loc.tagline}</div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span style={{fontSize:"12px",color:"rgba(255,255,255,0.6)",background:"rgba(255,255,255,0.15)",backdropFilter:"blur(6px)",padding:"5px 12px",borderRadius:"100px"}}>
                    🏠 {loc.villas} villas available
                  </span>
                  <button style={{padding:"10px 22px",borderRadius:"100px",background:Y,border:"none",fontSize:"12px",fontWeight:"700",color:DARK,cursor:"pointer"}}>
                    Explore →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ AIRBNB BANNER ══ */}
      <div style={{margin:"0 60px 72px",borderRadius:"22px",background:"#FFF9E6",border:"2px solid #F5C518",padding:"40px 48px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"24px",flexWrap:"wrap"}}>
        <div>
          <div style={{fontSize:"12px",fontWeight:"700",letterSpacing:"0.18em",color:Y,marginBottom:"8px"}}>BOOKING PARTNER</div>
          <span style={{fontSize:"36px",fontWeight:"800",color:"#FF5A5F",letterSpacing:"-1px"}}>airbnb</span>
        </div>
        <div style={{flex:1,minWidth:"240px"}}>
          <div style={{fontSize:"19px",fontWeight:"700",marginBottom:"6px",color:DARK}}>All bookings are handled via Airbnb</div>
          <div style={{fontSize:"14px",color:"#777",lineHeight:"1.65",fontWeight:"400"}}>
            Click any villa to go directly to our verified Airbnb listing. Secure payments, guest protection, and 24/7 Airbnb support included.
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          {["✓ Secure Payments","✓ Guest Protection","✓ 24/7 Support"].map((f,i)=>(
            <div key={i} style={{fontSize:"13px",fontWeight:"600",color:"#B8860B",background:"rgba(245,197,24,0.15)",padding:"7px 16px",borderRadius:"100px",border:"1px solid rgba(245,197,24,0.3)"}}>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* ══ REVIEWS SECTION ══ */}
      <div style={{padding:"72px 0 80px",overflow:"hidden",background:"#FAFAFA",borderTop:"1px solid #F0F0F0"}}>
        {/* Header */}
        <div style={{padding:"0 60px",display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"48px",flexWrap:"wrap",gap:"20px"}}>
          <div>
            <div style={{fontSize:"12px",fontWeight:"700",letterSpacing:"0.18em",color:Y,marginBottom:"8px"}}>GUEST STORIES</div>
            <h2 style={{fontSize:"34px",fontWeight:"700",letterSpacing:"-0.3px",marginBottom:"6px"}}>What Our Guests Say</h2>
            <p style={{fontSize:"15px",color:"#999",fontWeight:"400",fontStyle:"italic"}}>Real stays. Real memories. Real love.</p>
          </div>
          {/* Overall Rating Badge */}
          <div style={{background:"#fff",border:"2px solid #F5C518",borderRadius:"22px",padding:"20px 32px",textAlign:"center",boxShadow:"0 8px 28px rgba(245,197,24,0.18)"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"56px",color:"#1A1A1A",lineHeight:1}}>4.96</div>
            <div style={{display:"flex",justifyContent:"center",gap:"3px",margin:"7px 0 5px"}}>
              {[1,2,3,4,5].map(i=>(<span key={i} style={{color:Y,fontSize:"15px"}}>★</span>))}
            </div>
            <div style={{fontSize:"12px",color:"#AAA",fontWeight:"500"}}>431 reviews · Airbnb</div>
          </div>
        </div>

        {/* Marquee Row 1 — left to right */}
        <div style={{overflow:"hidden",marginBottom:"18px"}}>
          <div className="marquee-track">
            {row1.map((r,i)=>(
              <div key={i} className="review-card" style={{background:"#fff",border:"1px solid #EBEBEB",borderRadius:"22px",padding:"24px 26px",minWidth:"340px",maxWidth:"340px",marginRight:"18px",boxShadow:"0 4px 20px rgba(0,0,0,0.055)",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"14px"}}>
                  <div style={{width:"48px",height:"48px",borderRadius:"50%",overflow:"hidden",border:"2.5px solid #F5C518",flexShrink:0}}>
                    <img src={r.avatar} alt={r.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:"15px",fontWeight:"700",color:"#1A1A1A",marginBottom:"2px"}}>{r.name}</div>
                    <div style={{fontSize:"11.5px",color:"#BBB"}}>{r.country} · {r.date}</div>
                  </div>
                  <div style={{background:"rgba(245,197,24,0.13)",padding:"4px 10px",borderRadius:"100px",fontSize:"10px",fontWeight:"700",color:"#B8860B",letterSpacing:"0.04em",whiteSpace:"nowrap",flexShrink:0}}>
                    {r.villa.split(" ").slice(0,2).join(" ")}
                  </div>
                </div>
                <div style={{display:"flex",gap:"2px",marginBottom:"12px"}}>{renderStars(r.rating)}</div>
                <p style={{fontSize:"13.5px",color:"#555",lineHeight:"1.72",fontWeight:"400"}}>"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 — right to left */}
        <div style={{overflow:"hidden"}}>
          <div className="marquee-track-rev">
            {row2.map((r,i)=>(
              <div key={i} className="review-card" style={{background:"#fff",border:"1px solid #EBEBEB",borderRadius:"22px",padding:"24px 26px",minWidth:"340px",maxWidth:"340px",marginRight:"18px",boxShadow:"0 4px 20px rgba(0,0,0,0.055)",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"14px"}}>
                  <div style={{width:"48px",height:"48px",borderRadius:"50%",overflow:"hidden",border:"2.5px solid #F5C518",flexShrink:0}}>
                    <img src={r.avatar} alt={r.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:"15px",fontWeight:"700",color:"#1A1A1A",marginBottom:"2px"}}>{r.name}</div>
                    <div style={{fontSize:"11.5px",color:"#BBB"}}>{r.country} · {r.date}</div>
                  </div>
                  <div style={{background:"rgba(245,197,24,0.13)",padding:"4px 10px",borderRadius:"100px",fontSize:"10px",fontWeight:"700",color:"#B8860B",letterSpacing:"0.04em",whiteSpace:"nowrap",flexShrink:0}}>
                    {r.villa.split(" ").slice(0,2).join(" ")}
                  </div>
                </div>
                <div style={{display:"flex",gap:"2px",marginBottom:"12px"}}>{renderStars(r.rating)}</div>
                <p style={{fontSize:"13.5px",color:"#555",lineHeight:"1.72",fontWeight:"400"}}>"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Stats Bar */}
        <div style={{display:"flex",justifyContent:"center",gap:"52px",marginTop:"52px",flexWrap:"wrap",padding:"0 60px"}}>
          {[
            {icon:"🏆",val:"4.96",lbl:"Avg. Rating"},
            {icon:"💬",val:"431+",lbl:"Guest Reviews"},
            {icon:"🔄",val:"78%",lbl:"Return Guests"},
            {icon:"🌍",val:"40+",lbl:"Countries Visited"}
          ].map((s,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <div style={{fontSize:"28px",marginBottom:"6px"}}>{s.icon}</div>
              <div style={{fontSize:"26px",fontWeight:"800",color:"#1A1A1A",letterSpacing:"-0.5px",lineHeight:1}}>{s.val}</div>
              <div style={{fontSize:"12px",color:"#AAA",fontWeight:"500",marginTop:"4px"}}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer style={{background:DARK,color:"#fff",padding:"48px 60px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"48px",marginBottom:"40px"}}>
          {/* Brand */}
          <div>
            <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
              <div style={{width:"40px",height:"40px",background:"#fff",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px"}}>🐧</div>
              <div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"18px",letterSpacing:"0.2em",color:Y}}>PENGUIN VILLAS</div>
              </div>
            </div>
            <p style={{fontSize:"13px",color:"rgba(255,255,255,0.45)",lineHeight:"1.75",fontWeight:"300"}}>
              Handpicked private villas on the southern coast of Sri Lanka. Your escape awaits.
            </p>
          </div>
          {/* Links */}
          <div>
            <div style={{fontSize:"12px",fontWeight:"700",letterSpacing:"0.18em",color:Y,marginBottom:"20px"}}>EXPLORE</div>
            <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
              {navLinks.map(l=>(
                <span key={l} style={{fontSize:"14px",color:"rgba(255,255,255,0.5)",cursor:"pointer",fontWeight:"400"}}>{l}</span>
              ))}
            </div>
          </div>
          {/* Contact */}
          <div>
            <div style={{fontSize:"12px",fontWeight:"700",letterSpacing:"0.18em",color:Y,marginBottom:"20px"}}>CONTACT</div>
            <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
              <div style={{fontSize:"14px",color:"rgba(255,255,255,0.5)"}}>💬 WhatsApp us anytime</div>
              <div style={{fontSize:"14px",color:"rgba(255,255,255,0.5)"}}>📍 Weligama & Mirissa, Sri Lanka</div>
              <div style={{fontSize:"14px",color:"rgba(255,255,255,0.5)"}}>🏡 Also on Airbnb</div>
            </div>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:"24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"12px",color:"rgba(255,255,255,0.3)"}}>© 2026 Penguin Villas · Weligama & Mirissa, Sri Lanka</div>
          <div style={{fontSize:"12px",color:"rgba(255,255,255,0.3)"}}>Stay Different. Live Unforgettable.</div>
        </div>
      </footer>
    </div>
  );
}
