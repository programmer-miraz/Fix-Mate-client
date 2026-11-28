"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Confetti() {
    useEffect(() => {
        // Left side
        confetti({
            particleCount: 100,
            spread: 70,
            startVelocity: 45,
            origin: { x: 0, y: 0.6 },
            angle: 60,
        });

        // Right side
        confetti({
            particleCount: 100,
            spread: 70,
            startVelocity: 45,
            origin: { x: 1, y: 0.6 },
            angle: 120,
        });
    }, []);

    return null;
}