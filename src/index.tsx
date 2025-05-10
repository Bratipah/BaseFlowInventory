import './index.css';
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import React from "react";
import { render } from "react-dom";
import { App } from "./App";
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { config } from './config/wagmi';
import '@rainbow-me/rainbowkit/styles.css';

render(
  <WagmiProvider config={config}>
    <RainbowKitProvider>
      <MantineProvider>
        <App />
      </MantineProvider>
    </RainbowKitProvider>
  </WagmiProvider>,
  document.getElementById("root")
);