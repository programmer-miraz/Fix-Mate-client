"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Confetti() {
    useEffect(() => {
        const timer = setInterval(() => {
            // Left side
            // Left side
            confetti({
                particleCount: 70,
                spread: 70,
                startVelocity: 45,
                origin: { x: 0, y: 0.6 },
                angle: 60,
            });

            // Right side
            confetti({
                particleCount: 70,
                spread: 70,
                startVelocity: 45,
                origin: { x: 1, y: 0.6 },
                angle: 120,
            });
        }, 100);

        setTimeout(() => {
            clearInterval(timer);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return null;
}