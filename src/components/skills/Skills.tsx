'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'
import { 
  Bot, 
  Cpu, 
  Layers, 
  MessageSquareText, 
  Network, 
  ShieldCheck, 
  Workflow,
  Database
} from 'lucide-react'
import { 
  SiAnaconda, 
  SiCplusplus, 
  SiGithub, 
  SiJupyter, 
  SiNotion, 
  SiOpencv, 
  SiPandas, 
  SiPython, 
  SiReact, 
  SiScikitlearn, 
  SiTensorflow, 
  SiTypescript,
  SiFastapi,
  SiLangchain,
  SiCrewai,
  SiN8N,
  SiMake
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import React from 'react'

const categoryColors = [
  'from-surface-container-high/60 to-surface-container/30',
  'from-surface-container-highest/50 to-surface-container-low/20',
  'from-primary/10 to-surface-container/20',
  'from-surface-container-highest/60 to-surface-container-low/30',
]

const skillIconMap: Record<string, React.ReactNode> = {
  'Prompt Engineering': <MessageSquareText size={14} />,
  'LLM Workflow Design': <Workflow size={14} />,
  'Agentic AI Systems': <Bot size={14} />,
  'Autonomous Workflows': <Cpu size={14} />,
  'AI Safety Validation': <ShieldCheck size={14} />,
  'Multimodal Pipelines': <Layers size={14} />,
  'React': <SiReact size={14} />,
  'TypeScript': <SiTypescript size={14} />,
  'Python': <SiPython size={14} />,
  'Java': <FaJava size={14} />,
  'C++': <SiCplusplus size={14} />,
  'REST APIs': <Network size={14} />,
  'scikit-learn': <SiScikitlearn size={14} />,
  'Pandas': <SiPandas size={14} />,
  'OpenCV': <SiOpencv size={14} />,
  'TensorFlow': <SiTensorflow size={14} />,
  'Git & GitHub': <SiGithub size={14} />,
  'Notion': <SiNotion size={14} />,
  'Jupyter Notebook': <SiJupyter size={14} />,
  'Anaconda': <SiAnaconda size={14} />,
  'FastAPI': <SiFastapi size={14} />,
  'LangChain': <SiLangchain size={14} />,
  'CrewAI': <SiCrewai size={14} />,
  'ChromaDB': <Database size={14} />,
  'n8n': <SiN8N size={14} />,
  'make.com': <SiMake size={14} />,
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Skills & Tools"
          subtitle="Technologies and disciplines I work with regularly."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {portfolioData.skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <GlassCard
                hover={false}
                className={`h-full bg-gradient-to-b ${categoryColors[i]} p-6`}
              >
                <h3 className="font-heading text-sm font-semibold text-on-surface">
                  {cat.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-glass px-3 py-1.5 text-xs text-on-surface-variant/85 transition-colors hover:border-primary/30 hover:text-primary"
                    >
                      {skillIconMap[skill]}
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
