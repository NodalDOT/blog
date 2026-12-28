import gsap from "gsap";
import { assertDefined } from "@/lib/assert";

export function animateWorkspace(code: HTMLElement, lid: SVGRectElement, pupil: SVGGElement) {
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    const tokens: { node: Node; text: string }[] = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.textContent) tokens.push({ node, text: node.textContent });
    }

    let frame = 0;
    function typeCode() {
        cancelAnimationFrame(frame);
        for (const { node } of tokens) node.textContent = "";

        if (tokens.length === 0) return;
        let index = 0;
        let length = 0;
        function reveal() {
            const token = assertDefined(tokens[index], "Missing workspace code token");
            token.node.textContent = token.text.slice(0, ++length);
            if (length === token.text.length) {
                index++;
                length = 0;
            }
            if (index < tokens.length) frame = requestAnimationFrame(reveal);
        }
        reveal();
    }

    function restartBlink() {
        blink.duration(0.8).restart();
    }

    const blink = gsap.to(lid, {
        attr: { y: 100, height: 0 },
        duration: 0.8,
        ease: "power2.inOut",
        yoyo: true,
        repeat: 1,
        onComplete() {
            gsap.delayedCall(gsap.utils.random(2, 4), restartBlink);
        },
    });
    const gaze = gsap.to(pupil, {
        x: "random(-10, 10)",
        y: "random(-10, 10)",
        duration: gsap.utils.random(1, 2),
        ease: "power1.inOut",
        repeat: -1,
        repeatRefresh: true,
    });

    typeCode();
    return {
        replay() {
            typeCode();
            gsap.killTweensOf(restartBlink);
            blink.duration(0.3).restart();
        },
        dispose() {
            cancelAnimationFrame(frame);
            gsap.killTweensOf(restartBlink);
            blink.revert();
            gaze.revert();
            for (const { node, text } of tokens) node.textContent = text;
        },
    };
}
