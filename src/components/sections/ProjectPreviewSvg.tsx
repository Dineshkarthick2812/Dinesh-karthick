"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolioData";

export default function ProjectPreviewSvg({ type }: { type: ProjectItem["previewType"] }) {
  const prefersReducedMotion = useReducedMotion();

  if (type === "smart-lock") {
    return (
      <svg
        viewBox="0 0 360 175"
        className="w-full h-40 rounded-xl bg-slate-950/85 border border-cyan-400/20"
        role="img"
        aria-label="IoT RFID Smart Lock schematic preview"
      >
        {/* RFID Card */}
        <rect x="26" y="48" width="76" height="52" rx="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.75" />
        <rect x="38" y="62" width="18" height="14" rx="3" fill="#22d3ee" fillOpacity="0.25" stroke="#22d3ee" />
        <text x="64" y="90" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">
          RFID 13.56MHz
        </text>

        {/* RF Waves */}
        {[12, 22, 32].map((r, i) => (
          <path
            key={r}
            d={`M${112 + i * 8} 56 Q${122 + i * 8} 74 ${112 + i * 8} 92`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.6"
            strokeOpacity={0.85 - i * 0.22}
          >
            {!prefersReducedMotion && (
              <animate
                attributeName="stroke-opacity"
                values="0.2;0.95;0.2"
                dur="1.8s"
                begin={`${i * 0.25}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
        ))}

        {/* MCU Core */}
        <rect x="150" y="42" width="74" height="64" rx="10" fill="#0b1530" stroke="#3b82f6" strokeWidth="2" />
        <text x="187" y="70" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          MCU
        </text>
        <text x="187" y="86" textAnchor="middle" fill="#22d3ee" fontSize="7.5" fontFamily="monospace">
          AUTH: PASS
        </text>

        {/* Data link to Blynk Cloud & Lock */}
        <path
          d="M224 74 L268 74"
          stroke="#22d3ee"
          strokeWidth="2"
          strokeDasharray="5 3"
        >
          {!prefersReducedMotion && (
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />
          )}
        </path>

        {/* Lock Actuator */}
        <rect x="270" y="54" width="64" height="52" rx="10" fill="#0f172a" stroke="#a855f7" strokeWidth="1.8" />
        <path d="M292 54 V42 A10 10 0 0 1 312 42 V54" fill="none" stroke="#c084fc" strokeWidth="2.5" />
        <circle cx="302" cy="78" r="5" fill="#22d3ee" />
        <text x="302" y="96" textAnchor="middle" fill="#e9d5ff" fontSize="7.5" fontFamily="monospace">
          BLYNK LOCK
        </text>

        <text x="180" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          SPI BUS → UID VERIFY → RELAY ACTUATION → CLOUD LOG
        </text>
      </svg>
    );
  }

  if (type === "rc-vehicle") {
    return (
      <svg
        viewBox="0 0 360 175"
        className="w-full h-40 rounded-xl bg-slate-950/85 border border-blue-400/20"
        role="img"
        aria-label="Bluetooth Wireless Robotic Vehicle schematic preview"
      >
        {/* Mobile Controller */}
        <rect x="24" y="34" width="52" height="86" rx="9" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.8" />
        <circle cx="50" cy="64" r="11" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
        <path d="M50 56 V72 M42 64 H58" stroke="#22d3ee" strokeWidth="1.8" />
        <text x="50" y="108" textAnchor="middle" fill="#93c5fd" fontSize="7.5" fontFamily="monospace">
          BT APP
        </text>

        {/* Bluetooth Link */}
        <path d="M84 74 H140" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4">
          {!prefersReducedMotion && (
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.9s" repeatCount="indefinite" />
          )}
        </path>
        <text x="112" y="64" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">
          HC-05
        </text>

        {/* Rover Chassis */}
        <rect x="148" y="40" width="176" height="76" rx="12" fill="#0b1530" stroke="#3b82f6" strokeWidth="2" />
        {/* Wheels */}
        <rect x="164" y="28" width="38" height="10" rx="3" fill="#22d3ee" fillOpacity="0.45" />
        <rect x="270" y="28" width="38" height="10" rx="3" fill="#22d3ee" fillOpacity="0.45" />
        <rect x="164" y="118" width="38" height="10" rx="3" fill="#22d3ee" fillOpacity="0.45" />
        <rect x="270" y="118" width="38" height="10" rx="3" fill="#22d3ee" fillOpacity="0.45" />

        {/* Arduino + L298N inside Rover */}
        <rect x="166" y="54" width="66" height="48" rx="6" fill="#172554" stroke="#60a5fa" strokeWidth="1.3" />
        <text x="199" y="75" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          ARDUINO
        </text>
        <text x="199" y="90" textAnchor="middle" fill="#93c5fd" fontSize="7" fontFamily="monospace">
          UNO UART
        </text>

        <rect x="246" y="54" width="62" height="48" rx="6" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.3" />
        <text x="277" y="75" textAnchor="middle" fill="#e9d5ff" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          L298N
        </text>
        <text x="277" y="90" textAnchor="middle" fill="#c084fc" fontSize="7" fontFamily="monospace">
          H-BRIDGE
        </text>

        <text x="180" y="152" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          HC-05 SPP → UART RX/TX → PWM → DUAL DC MOTORS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 175"
      className="w-full h-40 rounded-xl bg-slate-950/85 border border-purple-400/20"
      role="img"
      aria-label="Automated Waste Segregation and IoT Monitoring schematic preview"
    >
      {/* Sensor Nodes */}
      {[
        { x: 24, label: "IR", color: "#22d3ee" },
        { x: 96, label: "PROX", color: "#3b82f6" },
        { x: 168, label: "MOIST", color: "#a855f7" },
      ].map((sensor, idx) => (
        <g key={sensor.label}>
          <rect
            x={sensor.x}
            y="26"
            width="58"
            height="34"
            rx="7"
            fill="#0f172a"
            stroke={sensor.color}
            strokeWidth="1.5"
          />
          <text
            x={sensor.x + 29}
            y="47"
            textAnchor="middle"
            fill={sensor.color}
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {sensor.label}
          </text>
          <path
            d={`M${sensor.x + 29} 60 V84`}
            stroke={sensor.color}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          >
            {!prefersReducedMotion && (
              <animate
                attributeName="stroke-dashoffset"
                from="14"
                to="0"
                dur="1.2s"
                begin={`${idx * 0.2}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
        </g>
      ))}

      {/* Classifier Node */}
      <rect x="24" y="84" width="202" height="40" rx="9" fill="#131b3a" stroke="#a855f7" strokeWidth="1.8" />
      <text x="125" y="102" textAnchor="middle" fill="#f3e8ff" fontSize="9" fontFamily="monospace" fontWeight="bold">
        SENSOR FUSION + AI CLASSIFIER
      </text>
      <text x="125" y="116" textAnchor="middle" fill="#67e8f9" fontSize="7.5" fontFamily="monospace">
        METAL // WET // DRY ROUTING
      </text>

      {/* Output Bins */}
      <path d="M226 104 H256" stroke="#22d3ee" strokeWidth="2" />
      {[
        { y: 26, label: "METAL", color: "#3b82f6" },
        { y: 66, label: "WET", color: "#22d3ee" },
        { y: 106, label: "DRY", color: "#a855f7" },
      ].map((bin) => (
        <g key={bin.label}>
          <rect
            x="258"
            y={bin.y}
            width="76"
            height="28"
            rx="6"
            fill="#0f172a"
            stroke={bin.color}
            strokeWidth="1.5"
          />
          <text
            x="296"
            y={bin.y + 17}
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="8"
            fontFamily="monospace"
          >
            {bin.label} BIN
          </text>
        </g>
      ))}

      <text x="180" y="154" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
        MULTI-SENSOR ARRAY → SERVO CHUTE → IOT TELEMETRY
      </text>
    </svg>
  );
}
