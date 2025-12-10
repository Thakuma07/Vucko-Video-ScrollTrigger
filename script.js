gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    if (window.innerWidth >= 900) {
        const lenis = new Lenis();
        const videoContainer = document.querySelector(".video-container-desktop");
        const videoTitleElements = document.querySelectorAll(".video-title p");

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add(time => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        const breakpoints = [
            { maxWidth: 1000, translateY: -135, movMultiplier: 450 },
            { maxWidth: 1100, translateY: -130, movMultiplier: 500 },
            { maxWidth: 1200, translateY: -125, movMultiplier: 550 },
            { maxWidth: 1300, translateY: -120, movMultiplier: 600 }
        ];

        const getValues = () => {
            const width = window.innerWidth;
            for (const bp of breakpoints) {
                if (width <= bp.maxWidth) return bp;
            }
            return { translateY: -110, movMultiplier: 650 };
        };

        const state = {
            scroll: 0,
            ...getValues(),
            scale: 0.25,
            fontSize: 80,
            gap: 2,
            targetX: 0,
            currentX: 0
        };

        window.addEventListener("resize", () => {
            Object.assign(state, getValues());
        });

        gsap.timeline({
            scrollTrigger: {
                trigger: ".intro",
                start: "top bottom",
                end: "top 10%",
                scrub: true,
                onUpdate: self => {
                    state.scroll = self.progress;
                    state.scale = gsap.utils.interpolate(0.25, 1, state.scroll);
                    state.fontSize = gsap.utils.interpolate(80, 20, state.scroll);
                    state.gap = gsap.utils.interpolate(2, 1, state.scroll);
                }
            }
        });

        document.addEventListener("mousemove", e => {
            state.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        });

        const animate = () => {
            const movement = (1 - state.scale) * state.movMultiplier;
            state.currentX = gsap.utils.interpolate(
                state.currentX,
                state.targetX * movement,
                0.05
            );

            videoContainer.style.transform = `
                translateY(${gsap.utils.interpolate(state.translateY, 0, state.scroll)}%)
                translateX(${state.currentX}px)
                scale(${state.scale})
            `;

            videoContainer.style.gap = `${state.gap}em`;
            videoTitleElements.forEach(el => el.style.fontSize = `${state.fontSize}px`);

            requestAnimationFrame(animate);
        };

        animate();
    }
});
