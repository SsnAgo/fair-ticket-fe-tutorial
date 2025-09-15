// wagmi.config.ts
"use client";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { anvil } from "wagmi/chains";

// ***替换为你自己的 projectId
// projectId 去 https://cloud.reown.com/ 进行申请
const projectId = "001e2ad8df250ee355b635d8570a9266";

export const config = getDefaultConfig({
  appName: "FairTicket",
  projectId: projectId,
  chains: [anvil],
  ssr: true,
});
