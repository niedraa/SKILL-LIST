import type { SkillDefinition } from "../types";
import seo from "./seo";
import aeoGeo from "./aeo-geo";
import marketing from "./marketing";
import socialMedia from "./social-media";
import blender3d from "./blender-3d";
import figmaDesign from "./figma-design";
import writingBooks from "./writing-books";
import frontend from "./frontend";
import backendDevops from "./backend-devops";
import dataAnalytics from "./data-analytics";
import aiAgents from "./ai-agents";
import videoAudio from "./video-audio";
import businessFinance from "./business-finance";
import legalCompliance from "./legal-compliance";
import productivity from "./productivity";
import educationResearch from "./education-research";
import ecommerce from "./ecommerce";
import gameDev from "./game-dev";
import careerLife from "./career-life";

export const officialSkills: SkillDefinition[] = [
  ...seo,
  ...aeoGeo,
  ...marketing,
  ...socialMedia,
  ...blender3d,
  ...figmaDesign,
  ...writingBooks,
  ...frontend,
  ...backendDevops,
  ...dataAnalytics,
  ...aiAgents,
  ...videoAudio,
  ...businessFinance,
  ...legalCompliance,
  ...productivity,
  ...educationResearch,
  ...ecommerce,
  ...gameDev,
  ...careerLife,
];
