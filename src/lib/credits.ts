import { supabase } from "./supabase";

export const CREDIT_COSTS = {
  "article-writer": 0,
  "seo-writer": 0,
  "blog-writer": 0,
  "ai-chat": 0,
  "code-gen": 0,
  "resume-builder": 0,
  "email-writer": 0,
  "social-caption": 0,
  "grammar-checker": 0,
  "paraphrasing": 0,
  "humanizer": 0,
  "ai-detector": 0,
  "hashtag-gen": 0,
  "cover-letter": 0,
  "business-name": 0,
  "slogan-gen": 0,
  "instagram-caption": 0,
  "tiktok-caption": 0,
  "youtube-title": 0,
  "youtube-desc": 0,
  "json-formatter": 0,
  "password-gen": 0,
  "qr-gen": 0,
  "img-compress": 0,
  "bg-remover": 0,
  "pdf-merge": 0,
  "pdf-split": 0,
  "pdf-compress": 0,
};

export async function getUserCredits(userId: string) {
  return 999999; // Unlimited for free tier
}

export async function deductCredits(userId: string, amount: number) {
  return { credits: 999999 };
}

export async function addCredits(userId: string, amount: number) {
  return { credits: 999999 };
}

export async function hasEnoughCredits(userId: string, toolId: string) {
  return true; // Always enough credits in free tier
}

export function getCreditCost(toolId: string): number {
  return 0;
}

// Plan-based credit limits
export const PLAN_CREDITS = {
  starter: Infinity,
  pro: Infinity,
  enterprise: Infinity,
};

export const PLAN_PRICES = {
  starter: 0,
  pro: 0,
  enterprise: 0,
};
