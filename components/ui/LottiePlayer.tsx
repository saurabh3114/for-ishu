"use client";

import dynamic from "next/dynamic";
import { type ComponentProps } from "react";

const Lottie = dynamic(() => import("lottie-react"), {
    ssr: false,
    loading: () => null
});

type LottiePlayerProps = ComponentProps<typeof Lottie>;

export function LottiePlayer(props: LottiePlayerProps) {
    return <Lottie {...props} />;
}
