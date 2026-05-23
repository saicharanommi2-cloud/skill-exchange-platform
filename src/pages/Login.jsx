import React, { useState, useEffect, useRef } from 'react';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [focused, setFocused] = useState('');
  const canvasRef = useRef(null);

  // Matrix rain effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    const fontSize = 13;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0,8,20,0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const isRed = Math.random() > 0.85;
        ctx.fillStyle = isRed
          ? `rgba(255,50,50,${0.3 + Math.random() * 0.5})`
          : `rgba(0,${150 + Math.floor(Math.random() * 105)},${200 + Math.floor(Math.random() * 55)},${0.2 + Math.random() * 0.5})`;
        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(char, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 50);
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    return () => { clearInterval(interval); window.removeEventListener('resize', resize); };
  }, []);

  // Locks data
  const locks = [
    { id:1, x:'8%',  y:'5%',  size:90,  color:'cyan',  speed:6,  delay:0,   opacity:0.9 },
    { id:2, x:'75%', y:'3%',  size:70,  color:'red',   speed:8,  delay:1,   opacity:0.85 },
    { id:3, x:'88%', y:'20%', size:55,  color:'cyan',  speed:7,  delay:2,   opacity:0.7 },
    { id:4, x:'5%',  y:'35%', size:50,  color:'red',   speed:9,  delay:0.5, opacity:0.65 },
    { id:5, x:'82%', y:'55%', size:60,  color:'cyan',  speed:6,  delay:1.5, opacity:0.75 },
    { id:6, x:'3%',  y:'65%', size:45,  color:'red',   speed:8,  delay:3,   opacity:0.6  },
    { id:7, x:'90%', y:'75%', size:50,  color:'cyan',  speed:7,  delay:0.8, opacity:0.65 },
    { id:8, x:'15%', y:'80%', size:40,  color:'red',   speed:9,  delay:2.2, opacity:0.55 },
    { id:9, x:'70%', y:'82%', size:38,  color:'cyan',  speed:6,  delay:1.8, opacity:0.5  },
  ];

  const LockIcon = ({ size, color }) => {
    const c = color === 'cyan' ? '#00cfff' : '#ff3333';
    const glow = color === 'cyan'
      ? 'drop-shadow(0 0 8px #00cfff) drop-shadow(0 0 20px #0088ff)'
      : 'drop-shadow(0 0 8px #ff3333) drop-shadow(0 0 20px #cc0000)';
    const s = size;
    const w = s * 0.65;
    const h = s * 0.55;
    const bx = (s - w) / 2;
    const by = s * 0.4;
    const shackleW = w * 0.45;
    const shackleX = (s - shackleW) / 2;

    return (
      <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s}
        style={{ filter: glow }}>
        {/* Shackle */}
        <path
          d={`M${shackleX} ${by + 4} 
              L${shackleX} ${by - s * 0.18} 
              Q${shackleX} ${by - s * 0.34} ${s / 2} ${by - s * 0.34}
              Q${shackleX + shackleW} ${by - s * 0.34} ${shackleX + shackleW} ${by - s * 0.18}
              L${shackleX + shackleW} ${by + 4}`}
          fill="none" stroke={c} strokeWidth={s * 0.07}
          strokeLinecap="round"/>
        {/* Body */}
        <rect x={bx} y={by} width={w} height={h} rx={s * 0.06}
          fill={`${c}18`} stroke={c} strokeWidth={s * 0.045}/>
        {/* Keyhole outer */}
        <circle cx={s / 2} cy={by + h * 0.4} r={s * 0.09}
          fill={`${c}40`} stroke={c} strokeWidth={s * 0.035}/>
        {/* Keyhole slot */}
        <rect x={s / 2 - s * 0.03} y={by + h * 0.44}
          width={s * 0.06} height={s * 0.14} rx={s * 0.02} fill={c}/>
        {/* Inner glow lines */}
        <line x1={bx + 6} y1={by + 8} x2={bx + w - 6} y2={by + 8}
          stroke={`${c}50`} strokeWidth="1"/>
        <line x1={bx + 6} y1={by + h - 8} x2={bx + w - 6} y2={by + h - 8}
          stroke={`${c}50`} strokeWidth="1"/>
      </svg>
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000814',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: "'Segoe UI', sans-serif",
    }}>

      <style>{`
        @keyframes floatLock {
          0%   { transform: translateY(0px) rotate(-3deg) scale(1); }
          25%  { transform: translateY(-18px) rotate(2deg) scale(1.03); }
          50%  { transform: translateY(-8px) rotate(-1deg) scale(0.98); }
          75%  { transform: translateY(-22px) rotate(3deg) scale(1.02); }
          100% { transform: translateY(0px) rotate(-3deg) scale(1); }
        }
        @keyframes pulseLock {
          0%,100% { opacity: 0.6; }
          50%     { opacity: 1; }
        }
        @keyframes waveMove {
          0%   { transform: translateX(0) scaleY(1); }
          50%  { transform: translateX(-40px) scaleY(1.1); }
          100% { transform: translateX(0) scaleY(1); }
        }
        @keyframes particleFloat {
          0%   { transform: translateY(0) translateX(0); opacity: 0.8; }
          50%  { transform: translateY(-30px) translateX(10px); opacity: 0.3; }
          100% { transform: translateY(0) translateX(0); opacity: 0.8; }
        }
        @keyframes gridPulse {
          0%,100% { opacity: 0.15; }
          50%     { opacity: 0.35; }
        }
        @keyframes scanLine {
          0%   { transform: translateY(-100%); opacity: 0; }
          10%  { opacity: 0.5; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes cardGlow {
          0%,100% { box-shadow: 0 0 30px rgba(0,180,255,.2), 0 0 80px rgba(0,100,255,.1), inset 0 1px 1px rgba(0,200,255,.15); }
          50%     { box-shadow: 0 0 50px rgba(0,200,255,.35), 0 0 120px rgba(0,120,255,.2), inset 0 1px 1px rgba(0,220,255,.25); }
        }
        @keyframes inputGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(0,180,255,0); }
          50%     { box-shadow: 0 0 12px 2px rgba(0,180,255,.25); }
        }
        @keyframes btnPulse {
          0%,100% { box-shadow: 0 0 20px rgba(0,150,255,.5), 0 4px 20px rgba(0,100,200,.4); }
          50%     { box-shadow: 0 0 40px rgba(0,200,255,.8), 0 8px 30px rgba(0,150,255,.6); }
        }
        @keyframes topBarScan {
          0%   { left: -100%; }
          100% { left: 100%; }
        }
        .lock-float {
          position: absolute;
          animation: floatLock var(--spd) ease-in-out infinite,
                     pulseLock calc(var(--spd) * 0.7) ease-in-out infinite;
          animation-delay: var(--dly), var(--dly);
        }
        .wave-svg { animation: waveMove 6s ease-in-out infinite; }
        .scan-line {
          position: absolute; left: 0; width: 100%; height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0,200,255,.6), transparent);
          animation: scanLine 8s linear infinite;
          pointer-events: none; z-index: 3;
        }
        .input-cyber {
          width: 100%;
          background: rgba(0,20,40,0.7);
          border: 1px solid rgba(0,150,255,.3);
          border-radius: 10px;
          padding: 14px 18px 14px 46px;
          color: white;
          font-size: 14px;
          margin-bottom: 16px;
          outline: none;
          box-sizing: border-box;
          transition: all .3s;
          letter-spacing: .5px;
        }
        .input-cyber:focus {
          border: 1px solid rgba(0,200,255,.8);
          background: rgba(0,30,60,.8);
          animation: inputGlow 1.5s ease-in-out infinite;
        }
        .input-cyber::placeholder { color: rgba(0,180,255,.4); }
        .login-btn {
          width: 100%; padding: 15px; border-radius: 12px; border: none;
          background: linear-gradient(135deg, #0050cc, #0099ff, #00ccff);
          color: white; font-size: 15px; font-weight: 800; cursor: pointer;
          letter-spacing: 2px; text-transform: uppercase;
          animation: btnPulse 2s ease-in-out infinite;
          position: relative; overflow: hidden;
          transition: transform .2s;
        }
        .login-btn::after {
          content: '';
          position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent);
          animation: topBarScan 3s linear infinite;
        }
        .login-btn:hover { transform: translateY(-2px) scale(1.01); }
      `}</style>

      {/* Matrix canvas */}
      <canvas ref={canvasRef} style={{
        position:'absolute', inset:0, zIndex:0, opacity:0.7,
      }}/>

      {/* Scan line */}
      <div className="scan-line" style={{ top: '20%' }}/>
      <div className="scan-line" style={{ top: '60%', animationDelay: '4s' }}/>

      {/* Grid overlay */}
      <svg style={{
        position:'absolute', inset:0, width:'100%', height:'100%',
        zIndex:1, pointerEvents:'none',
        animation:'gridPulse 4s ease-in-out infinite',
      }}>
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none"
              stroke="rgba(0,150,255,.12)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>

      {/* Wave at bottom */}
      <svg className="wave-svg" style={{
        position:'absolute', bottom:0, left:0,
        width:'100%', zIndex:2, pointerEvents:'none',
      }} viewBox="0 0 1200 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,150,255,.15)"/>
            <stop offset="100%" stopColor="rgba(0,50,150,.05)"/>
          </linearGradient>
        </defs>
        {/* Particles on wave */}
        {Array.from({length:30},(_,i)=>(
          <circle key={i}
            cx={i*42} cy={100+Math.sin(i*.8)*35}
            r={i%5===0?3:i%3===0?2:1.2}
            fill={i%3===0?'rgba(255,50,50,.7)':'rgba(0,200,255,.7)'}
            style={{animation:`particleFloat ${2+i%4}s ease-in-out infinite`,
              animationDelay:`${i*.15}s`}}/>
        ))}
        <path
          d="M0 120 Q150 60 300 100 Q450 140 600 90 Q750 40 900 100 Q1050 160 1200 110 L1200 200 L0 200 Z"
          fill="url(#waveGrad)"/>
        <path
          d="M0 130 Q150 70 300 110 Q450 150 600 100 Q750 50 900 110 Q1050 170 1200 120"
          fill="none" stroke="rgba(0,200,255,.4)" strokeWidth="2"/>
        <path
          d="M0 140 Q200 90 400 120 Q600 150 800 100 Q1000 50 1200 130"
          fill="none" stroke="rgba(255,50,50,.25)" strokeWidth="1.5"/>
      </svg>

      {/* Floating lock icons */}
      {locks.map(lock=>(
        <div key={lock.id} className="lock-float"
          style={{
            left: lock.x, top: lock.y, zIndex: 4,
            '--spd': `${lock.speed}s`,
            '--dly': `${lock.delay}s`,
            opacity: lock.opacity,
          }}>
          <LockIcon size={lock.size} color={lock.color}/>
        </div>
      ))}

      {/* Floating particles */}
      {Array.from({length:20},(_,i)=>(
        <div key={i} style={{
          position:'absolute',
          left:`${(i*17.3)%100}%`,
          top:`${(i*23.7)%90}%`,
          width: i%5===0?4:2, height: i%5===0?4:2,
          borderRadius:'50%',
          background: i%3===0?'rgba(255,50,50,.6)':'rgba(0,200,255,.5)',
          zIndex:3,
          animation:`particleFloat ${3+i%5}s ease-in-out infinite`,
          animationDelay:`${i*.3}s`,
        }}/>
      ))}

      {/* LOGIN CARD */}
      <div style={{
        position:'relative', zIndex:10,
        width:'100%', maxWidth:'420px',
        margin:'0 16px',
      }}>

        {/* Card */}
        <div style={{
          background:'rgba(0,10,30,.85)',
          backdropFilter:'blur(24px)',
          WebkitBackdropFilter:'blur(24px)',
          borderRadius:'20px',
          padding:'0',
          animation:'cardGlow 3s ease-in-out infinite',
          border:'1px solid rgba(0,150,255,.3)',
          overflow:'hidden',
        }}>

          {/* Card header */}
          <div style={{
            background:'linear-gradient(135deg,rgba(0,40,100,.9),rgba(0,20,60,.9))',
            padding:'28px 36px 24px',
            borderBottom:'1px solid rgba(0,150,255,.2)',
            position:'relative',
            overflow:'hidden',
          }}>
            {/* Header scan */}
            <div style={{
              position:'absolute', top:0, left:'-100%', width:'100%', height:'100%',
              background:'linear-gradient(90deg,transparent,rgba(0,200,255,.08),transparent)',
              animation:'topBarScan 4s linear infinite',
            }}/>
            {/* Lock icon in header */}
            <div style={{display:'flex',alignItems:'center',gap:'14px',marginBottom:'8px'}}>
              <div style={{
                width:44, height:44,
                background:'rgba(0,100,255,.2)',
                borderRadius:'12px',
                border:'1px solid rgba(0,200,255,.4)',
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <LockIcon size={28} color="cyan"/>
              </div>
              <div>
                <div style={{
                  color:'rgba(0,200,255,.6)',
                  fontSize:'10px',
                  letterSpacing:'3px',
                  textTransform:'uppercase',
                  marginBottom:'2px',
                }}>SECURE ACCESS</div>
                <div style={{
                  color:'white',
                  fontSize:'22px',
                  fontWeight:'800',
                  letterSpacing:'-.5px',
                }}>
                  {isLogin ? 'Authentication' : 'New Identity'}
                </div>
              </div>
            </div>
            <p style={{color:'rgba(0,180,255,.5)',fontSize:'12px',
              letterSpacing:'1px',margin:0}}>
              {isLogin
                ? '[ ENTER CREDENTIALS TO PROCEED ]'
                : '[ INITIALIZE NEW SECURE ACCOUNT ]'}
            </p>
          </div>

          {/* Card body */}
          <div style={{padding:'28px 36px 32px'}}>

            {/* Status bar */}
            <div style={{
              display:'flex', alignItems:'center', gap:'8px',
              marginBottom:'24px', padding:'8px 14px',
              background:'rgba(0,30,60,.6)',
              borderRadius:'8px',
              border:'1px solid rgba(0,100,255,.2)',
            }}>
              <div style={{
                width:8, height:8, borderRadius:'50%',
                background:'#00ff88',
                boxShadow:'0 0 8px #00ff88',
                animation:'pulseLock 1.5s ease-in-out infinite',
              }}/>
              <span style={{color:'rgba(0,200,100,.8)',fontSize:'11px',
                letterSpacing:'1.5px',textTransform:'uppercase'}}>
                SYSTEM ONLINE — ENCRYPTED CONNECTION
              </span>
            </div>

            {/* Input fields */}
            {!isLogin && (
              <div style={{position:'relative',marginBottom:'0'}}>
                <span style={{
                  position:'absolute', left:14, top:'50%',
                  transform:'translateY(-50%)',
                  color:'rgba(0,180,255,.5)',fontSize:'16px',
                  marginTop:'-8px',
                }}>👤</span>
                <input type="text" placeholder="FULL NAME"
                  className="input-cyber"
                  onFocus={()=>setFocused('name')}
                  onBlur={()=>setFocused('')}/>
              </div>
            )}

            <div style={{position:'relative'}}>
              <span style={{
                position:'absolute', left:15, top:'50%',
                transform:'translateY(-50%)',
                color:'rgba(0,180,255,.5)',fontSize:'15px',
                marginTop:'-8px',
              }}>✉</span>
              <input type="email" placeholder="ACCESS ID (EMAIL)"
                className="input-cyber"
                onFocus={()=>setFocused('email')}
                onBlur={()=>setFocused('')}/>
            </div>

            <div style={{position:'relative'}}>
              <span style={{
                position:'absolute', left:14, top:'50%',
                transform:'translateY(-50%)',
                color:'rgba(0,180,255,.5)',fontSize:'16px',
                marginTop:'-8px',
              }}>🔑</span>
              <input type="password" placeholder="CIPHER KEY (PASSWORD)"
                className="input-cyber"
                onFocus={()=>setFocused('password')}
                onBlur={()=>setFocused('')}/>
            </div>

            {/* Progress bar when focused */}
            {focused && (
              <div style={{
                height:2, background:'rgba(0,50,100,.5)',
                borderRadius:1, marginBottom:16, marginTop:-8,
                overflow:'hidden',
              }}>
                <div style={{
                  height:'100%', width:'100%',
                  background:'linear-gradient(90deg,#0050ff,#00cfff)',
                  animation:'topBarScan 1.5s linear infinite',
                }}/>
              </div>
            )}

            {/* Login button */}
            <button className="login-btn" style={{marginTop:'8px'}}>
              {isLogin ? '🔐 AUTHENTICATE' : '⚡ INITIALIZE'}
            </button>

            {/* Divider */}
            <div style={{
              display:'flex', alignItems:'center', gap:'12px',
              margin:'20px 0 16px',
            }}>
              <div style={{flex:1,height:1,background:'rgba(0,100,255,.2)'}}/>
              <span style={{color:'rgba(0,150,255,.4)',fontSize:'11px',
                letterSpacing:'2px'}}>OR</span>
              <div style={{flex:1,height:1,background:'rgba(0,100,255,.2)'}}/>
            </div>

            {/* Switch login/register */}
            <div style={{textAlign:'center'}}>
              <span style={{color:'rgba(255,255,255,.3)',fontSize:'13px'}}>
                {isLogin ? 'No credentials? ' : 'Already registered? '}
              </span>
              <button onClick={()=>setIsLogin(!isLogin)}
                style={{
                  color:'#00cfff', background:'none', border:'none',
                  cursor:'pointer', fontSize:'13px', fontWeight:'700',
                  letterSpacing:'1px',textDecoration:'underline',
                  textDecorationColor:'rgba(0,200,255,.3)',
                }}>
                {isLogin ? 'REQUEST ACCESS →' : 'SIGN IN →'}
              </button>
            </div>

            {/* Footer */}
            <div style={{
              marginTop:'20px', padding:'12px',
              background:'rgba(0,20,50,.5)',
              borderRadius:'8px',
              border:'1px solid rgba(0,80,150,.2)',
              textAlign:'center',
            }}>
              <span style={{color:'rgba(0,150,200,.4)',fontSize:'10px',
                letterSpacing:'1.5px'}}>
                🔒 256-BIT ENCRYPTED · ZERO KNOWLEDGE · SECURE
              </span>
            </div>

          </div>
        </div>

        {/* Corner decorations */}
        {[
          {top:-2,left:-2,borderTop:'2px solid rgba(0,200,255,.8)',borderLeft:'2px solid rgba(0,200,255,.8)'},
          {top:-2,right:-2,borderTop:'2px solid rgba(0,200,255,.8)',borderRight:'2px solid rgba(0,200,255,.8)'},
          {bottom:-2,left:-2,borderBottom:'2px solid rgba(0,200,255,.8)',borderLeft:'2px solid rgba(0,200,255,.8)'},
          {bottom:-2,right:-2,borderBottom:'2px solid rgba(0,200,255,.8)',borderRight:'2px solid rgba(0,200,255,.8)'},
        ].map((s,i)=>(
          <div key={i} style={{
            position:'absolute',width:16,height:16,...s,
          }}/>
        ))}

      </div>
    </div>
  );
}

export default Login;