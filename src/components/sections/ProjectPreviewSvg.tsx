"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolioData";

/**
 * Clean Prime-blue & slate technical schematic previews (no neon colors).
 */
export default function ProjectPreviewSvg({ type }: { type: ProjectItem["previewType"] }) {
  const prefersReducedMotion = useReducedMotion();

  if (type === "smart-lock") {
    return (
      <svg
        viewBox="0 0 360 175"
        className="w-full h-44 rounded-lg bg-[#0F171E] border border-white/10"
        role="img"
        aria-label="IoT RFID Smart Lock schematic preview"
      >
        <rect x="26" y="48" width="76" height="52" rx="8" fill="#1B2530" stroke="#00A8E1" strokeWidth="1.5" />
        <rect x="38" y="62" width="18" height="14" rx="3" fill="#00A8E1" fillOpacity="0.2" stroke="#00A8E1" />
        <text x="64" y="90" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="monospace">
          RFID 13.56MHz
        </text>

        {[12, 22, 32].map((r, i) => (
          <path
            key={r}
            d={`M${112 + i * 8} 56 Q${122 + i * 8} 74 ${112 + i * 8} 92`}
            fill="none"
            stroke="#00A8E1"
            strokeWidth="1.5"
            strokeOpacity={0.85 - i * 0.22}
          >
            {!prefersReducedMotion && (
              <animate
                attributeName="stroke-opacity"
                values="0.25;0.9;0.25"
                dur="2s"
                begin={`${i * 0.28}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
        ))}

        <rect x="150" y="42" width="74" height="64" rx="10" fill="#1B2530" stroke="#1A98FF" strokeWidth="1.75" />
        <text x="187" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          MCU
        </text>
        <text x="187" y="86" textAnchor="middle" fill="#66D1F5" fontSize="7.5" fontFamily="monospace">
          AUTH: PASS
        </text>

        <path d="M224 74 L268 74" stroke="#00A8E1" strokeWidth="1.8" strokeDasharray="5 3">
          {!prefersReducedMotion && (
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.2s" repeatCount="indefinite" />
          )}
        </path>

        <rect x="270" y="54" width="64" height="52" rx="10" fill="#1B2530" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M292 54 V42 A10 10 0 0 1 312 42 V54" fill="none" stroke="#CBD5E1" strokeWidth="2.2" />
        <circle cx="302" cy="78" r="5" fill="#00A8E1" />
        <text x="302" y="96" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="monospace">
          BLYNK LOCK
        </text>

        <text x="180" y="148" textAnchor="middle" fill="#8197A4" fontSize="8.5" fontFamily="monospace">
          SPI BUS → UID VERIFY → RELAY ACTUATION → CLOUD LOG
        </text>
      </svg>
    );
  }

  if (type === "rc-vehicle") {
    return (
      <svg
        viewBox="0 0 360 175"
        className="w-full h-44 rounded-lg bg-[#0F171E] border border-white/10"
        role="img"
        aria-label="Bluetooth Wireless Robotic Vehicle schematic preview"
      >
        <rect x="24" y="34" width="52" height="86" rx="9" fill="#1B2530" stroke="#1A98FF" strokeWidth="1.6" />
        <circle cx="50" cy="64" r="11" fill="none" stroke="#00A8E1" strokeWidth="1.5" />
        <path d="M50 56 V72 M42 64 H58" stroke="#00A8E1" strokeWidth="1.8" />
        <text x="50" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">
          BT APP
        </text>

        <path d="M84 74 H140" stroke="#00A8E1" strokeWidth="1.8" strokeDasharray="4 4">
          {!prefersReducedMotion && (
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.1s" repeatCount="indefinite" />
          )}
        </path>
        <text x="112" y="64" textAnchor="middle" fill="#66D1F5" fontSize="8" fontFamily="monospace">
          HC-05
        </text>

        <rect x="148" y="40" width="176" height="76" rx="12" fill="#1B2530" stroke="#1A98FF" strokeWidth="1.75" />
        <rect x="164" y="28" width="38" height="10" rx="3" fill="#00A8E1" fillOpacity="0.45" />
        <rect x="270" y="28" width="38" height="10" rx="3" fill="#00A8E1" fillOpacity="0.45" />
        <rect x="164" y="118" width="38" height="10" rx="3" fill="#00A8E1" fillOpacity="0.45" />
        <rect x="270" y="118" width="38" height="10" rx="3" fill="#00A8E1" fillOpacity="0.45" />

        <rect x="166" y="54" width="66" height="48" rx="6" fill="#232F3E" stroke="#64748B" strokeWidth="1.2" />
        <text x="199" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          ARDUINO
        </text>
        <text x="199" y="90" textAnchor="middle" fill="#99B0BE" fontSize="7" fontFamily="monospace">
          UNO UART
        </text>

        <rect x="246" y="54" width="62" height="48" rx="6" fill="#232F3E" stroke="#00A8E1" strokeWidth="1.2" />
        <text x="277" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          L298N
        </text>
        <text x="277" y="90" textAnchor="middle" fill="#66D1F5" fontSize="7" fontFamily="monospace">
          H-BRIDGE
        </text>

        <text x="180" y="152" textAnchor="middle" fill="#8197A4" fontSize="8.5" fontFamily="monospace">
          HC-05 SPP → UART RX/TX → PWM → DUAL DC MOTORS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 175"
      className="w-full h-44 rounded-lg bg-[#0F171E] border border-white/10"
      role="img"
      aria-label="Automated Waste Segregation and IoT Monitoring schematic preview"
    >
      {[
        { x: 24, label: "IR", color: "#00A8E1" },
        { x: 96, label: "PROX", color: "#1A98FF" },
        { x: 168, label: "MOIST", color: "#94A3B8" },
      ].map((sensor, idx) => (
        <g key={sensor.label}>
          <rect
            x={sensor.x}
            y="26"
            width="58"
            height="34"
            rx="7"
            fill="#1B2530"
            stroke={sensor.color}
            strokeWidth="1.5"
          />
          <text
            x={sensor.x + 29}
            y="47"
            textAnchor="middle"
            fill="#F2F4F8"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {sensor.label}
          </text>
          <path d={`M${sensor.x + 29} 60 V84`} stroke={sensor.color} strokeWidth="1.5" strokeDasharray="4 3">
            {!prefersReducedMotion && (
              <animate
                attributeName="stroke-dashoffset"
                from="14"
                to="0"
                dur="1.4s"
                begin={`${idx * 0.2}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
        </g>
      ))}

      <rect x="24" y="84" width="202" height="40" rx="9" fill="#232F3E" stroke="#00A8E1" strokeWidth="1.6" />
      <text x="125" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">
        SENSOR FUSION + AI CLASSIFIER
      </text>
      <text x="125" y="116" textAnchor="middle" fill="#66D1F5" fontSize="7.5" fontFamily="monospace">
        METAL // WET // DRY ROUTING
      </text>

      <path d="M226 104 H256" stroke="#00A8E1" strokeWidth="1.8" />
      {[
        { y: 26, label: "METAL", color: "#1A98FF" },
        { y: 66, label: "WET", color: "#00A8E1" },
        { y: 106, label: "DRY", color: "#94A3B8" },
      ].map((bin) => (
        <g key={bin.label}>
          <rect
            x="258"
            y={bin.y}
            width="76"
            height="28"
            rx="6"
            fill="#1B2530"
            stroke={bin.color}
            strokeWidth="1.4"
          />
          <text x="296" y={bin.y + 17} textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="monospace">
            {bin.label} BIN
          </text>
        </g>
      ))}

      <text x="180" y="154" textAnchor="middle" fill="#8197A4" fontSize="8.5" fontFamily="monospace">
        MULTI-SENSOR ARRAY → SERVO CHUTE → IOT TELEMETRY
      </text>
    </svg>
  );
}
