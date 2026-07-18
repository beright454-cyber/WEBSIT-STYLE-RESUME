document.addEventListener("DOMContentLoaded", () => {
    // Smooth Scrolling via Lenis
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Custom Cursor Logic
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    
    if (cursor && follower) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;
            requestAnimationFrame(animateFollower);
        }
        animateFollower();
    }

    // GSAP Initialization
    gsap.registerPlugin(ScrollTrigger);

    // Animate cards on scroll for a premium feel
    const cards = gsap.utils.toArray('.bg-white.rounded-3xl');
    cards.forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { 
                trigger: card, 
                start: "top 90%",
            },
            y: 40, 
            opacity: 0, 
            duration: 0.8, 
            ease: "power3.out"
        });
    });

    // Three.js Background (Updated for Light Theme)
    const canvas = document.getElementById('webgl-bg');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    // Use alpha: true so the CSS light background shows through
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 200;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Updated particle color to a pleasant blue that looks good on white
    const material = new THREE.PointsMaterial({ 
        size: 0.2, 
        color: 0x3b82f6, 
        transparent: true, 
        opacity: 0.4, 
        blending: THREE.NormalBlending 
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    let mouseX3D = 0; let mouseY3D = 0;
    document.addEventListener('mousemove', (event) => {
        mouseX3D = (event.clientX / window.innerWidth) - 0.5;
        mouseY3D = (event.clientY / window.innerHeight) - 0.5;
    });

    const clock = new THREE.Clock();
    const tick = () => {
        const elapsedTime = clock.getElapsedTime();
        particlesMesh.rotation.y = elapsedTime * 0.03;
        particlesMesh.rotation.x = elapsedTime * 0.01;
        particlesMesh.position.x += (mouseX3D * 5 - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (-mouseY3D * 5 - particlesMesh.position.y) * 0.05;
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
    }
    tick();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Language Toggle
    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    let isEnglish = true;

    langToggle.addEventListener('click', () => {
        isEnglish = !isEnglish;
        langText.innerText = isEnglish ? "EN" : "PL";
    });
});