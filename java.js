    /* --- SKELETAL DRAGON CODE --- */
    const canvas = document.getElementById('dragonCanvas');
    const ctx = canvas.getContext('2d');
    let segments = [];
    const num = 35;
    let mouse = { x: window.innerWidth/2, y: window.innerHeight/2 };

    function init() {
        canvas.width = window.innerWidth; 
        canvas.height = window.innerHeight;
        segments = [];
        for(let i=0; i<num; i++) segments.push({x: mouse.x, y: mouse.y, angle: 0});
    }

    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('resize', init);

    function animate() {
        ctx.clearRect(0,0,canvas.width, canvas.height);
        
        // Dragon head follows mouse
        segments[0].x += (mouse.x - segments[0].x) * 0.15;
        segments[0].y += (mouse.y - segments[0].y) * 0.15;

        for(let i=1; i<num; i++){
            const s = segments[i]; const p = segments[i-1];
            s.angle = Math.atan2(p.y - s.y, p.x - s.x);
            s.x = p.x - Math.cos(s.angle) * 12;
            s.y = p.y - Math.sin(s.angle) * 12;
        }

        for(let i=num-1; i>=0; i--){
            const s = segments[i]; const t = (num-i)/num;
            ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.angle);
            
            if(i==0){
                ctx.fillStyle="white"; ctx.beginPath();
                ctx.moveTo(15,0); ctx.lineTo(-5,-10); ctx.lineTo(-10,0); ctx.lineTo(-5,10);
                ctx.fill();
            } else {
                ctx.strokeStyle = `rgba(139, 124, 163, ${t*0.5})`;
                ctx.lineWidth = 2 * t;
                ctx.beginPath(); ctx.moveTo(0,-18*t); ctx.lineTo(0,18*t); ctx.stroke();
            }
            ctx.restore();
        }
        requestAnimationFrame(animate);
    }
    
    init(); animate();