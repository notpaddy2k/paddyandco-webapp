"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const agentLabels = [
  "Sales Agent",
  "Ops Agent",
  "Data Agent",
  "Support Agent",
  "Analytics Agent",
  "Marketing Agent",
];

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  isCenter?: boolean;
}

export function NetworkGraph() {
  const [currentLabelIndex, setCurrentLabelIndex] = useState(0);
  const [nodes, setNodes] = useState<Node[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLabelIndex((prev) => (prev + 1) % agentLabels.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const generateNodes = () => {
      const width = containerRef.current?.offsetWidth || 800;
      const height = containerRef.current?.offsetHeight || 600;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.35;

      const newNodes: Node[] = [
        {
          id: "center",
          x: centerX,
          y: centerY,
          label: "Claude Orchestrator",
          isCenter: true,
        },
      ];

      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        newNodes.push({
          id: `agent-${i}`,
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle),
          label: agentLabels[i],
        });
      }

      setNodes(newNodes);
    };

    generateNodes();
    window.addEventListener("resize", generateNodes);
    return () => window.removeEventListener("resize", generateNodes);
  }, []);

  const centerNode = nodes.find((n) => n.isCenter);
  const agentNodes = nodes.filter((n) => !n.isCenter);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden opacity-30"
    >
      <svg className="w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Connection lines */}
        {centerNode &&
          agentNodes.map((node, index) => (
            <motion.line
              key={`line-${node.id}`}
              x1={centerNode.x}
              y1={centerNode.y}
              x2={node.x}
              y2={node.y}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                pathLength: { duration: 1.5, delay: index * 0.1 },
                opacity: {
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.2,
                },
              }}
            />
          ))}

        {/* Agent nodes */}
        {agentNodes.map((node, index) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="8"
              fill="#6366F1"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                },
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                },
              }}
            />
            <motion.text
              x={node.x}
              y={node.y + 28}
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="12"
              fontFamily="var(--font-inter)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              {agentLabels[(index + currentLabelIndex) % agentLabels.length]}
            </motion.text>
          </g>
        ))}

        {/* Center node */}
        {centerNode && (
          <g>
            <motion.circle
              cx={centerNode.x}
              cy={centerNode.y}
              r="24"
              fill="#6366F1"
              initial={{ scale: 0 }}
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx={centerNode.x}
              cy={centerNode.y}
              r="32"
              fill="transparent"
              stroke="#6366F1"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.text
              x={centerNode.x}
              y={centerNode.y + 55}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="500"
              fontFamily="var(--font-inter)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Claude Orchestrator
            </motion.text>
          </g>
        )}
      </svg>
    </div>
  );
}
