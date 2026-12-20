import { z } from "astro/zod";
import type { ResourceSchema } from "../../../content.config.ts";

export type Resource = z.infer<typeof ResourceSchema>;