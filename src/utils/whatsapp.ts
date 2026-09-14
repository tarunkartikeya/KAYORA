import { PersonalizerConfig } from '../types';

export const PHONE_NUMBER = '+919182778494';
export const DISPLAY_PHONE = '+91 91827 78494';
export const WHATSAPP_NUMBER = '919182778494'; // 91 + 9182778494
export const STUDIO_EMAIL = 'kayora.web@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/kayora.web?stkn=MTcwZmp0cnV0Ymg5ag==';

/**
 * Generate formatted WhatsApp message link
 */
export function generateWhatsAppLink(config: Partial<PersonalizerConfig>): string {
  const parts: string[] = ['*KAYORA — Bespoke Project Inquiry* ✨\n'];

  if (config.name) {
    parts.push(`*Name:* ${config.name}`);
  }
  if (config.brandName) {
    parts.push(`*Brand / Project:* ${config.brandName}`);
  }
  if (config.whatYouDo) {
    parts.push(`*Field / Role:* ${config.whatYouDo}`);
  }
  if (config.websiteType) {
    parts.push(`*Website Type:* ${config.websiteType.toUpperCase()}`);
  }
  if (config.style) {
    parts.push(`*Aesthetic Style:* ${config.style.toUpperCase()}`);
  }
  if (config.selectedPaletteId) {
    parts.push(`*Selected Palette:* ${config.selectedPaletteId.toUpperCase()}`);
  }
  if (config.customShades) {
    parts.push(`*Specific Shades / Colors:* "${config.customShades}"`);
  }
  if (config.features && config.features.length > 0) {
    parts.push(`*Key Features:* ${config.features.join(', ')}`);
  }
  if (config.budgetRange) {
    const budgetMap = {
      accessible: 'Accessible / Essential',
      studio: 'Studio Signature',
      bespoke: 'Bespoke Haute Digital'
    };
    parts.push(`*Budget Tier:* ${budgetMap[config.budgetRange] || config.budgetRange}`);
  }
  if (config.contact) {
    parts.push(`*Client Contact:* ${config.contact}`);
  }
  if (config.vision) {
    parts.push(`\n*Vision & Dream Notes:*\n"${config.vision}"`);
  }

  parts.push('\n_Hello KAYORA Studio, I would like to discuss building this project with you._');

  const message = encodeURIComponent(parts.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Generate quick WhatsApp consultation link
 */
export function generateQuickWhatsAppLink(topic: string = 'General Inquiry'): string {
  const text = encodeURIComponent(`Hello KAYORA! I'm interested in discussing a website project with you (${topic}). Could we talk?`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Generate structured Email / Gmail dispatch link for Personalizer Studio
 */
export function generatePersonalizerEmailLink(config: PersonalizerConfig): string {
  const subject = encodeURIComponent(`[KAYORA Brief] ${config.brandName || config.name || 'New Project'} — ${config.websiteType.toUpperCase()} (${config.style.toUpperCase()})`);
  
  const bodyText = [
    '========================================',
    'KAYORA STUDIO — BESPOKE PROJECT BRIEF',
    '========================================\n',
    `Client Name: ${config.name || 'Not specified'}`,
    `Brand / Project Name: ${config.brandName || 'Not specified'}`,
    `Field / What You Do: ${config.whatYouDo || 'Not specified'}`,
    `Contact (Email / Phone): ${config.contact || 'Not specified'}\n`,
    '----------------------------------------',
    'AESTHETICS & COLOR SHADES',
    '----------------------------------------',
    `Website Type: ${config.websiteType.toUpperCase()}`,
    `Desired Aesthetic: ${config.style.toUpperCase()}`,
    `Color Palette Style: ${config.selectedPaletteId.toUpperCase()}`,
    `Specific Shades / Custom Colors: ${config.customShades || 'None specified (Studio Choice)'}`,
    `Budget Tier: ${config.budgetRange.toUpperCase()}`,
    `Key Features: ${config.features.join(', ') || 'Standard'}\n`,
    '----------------------------------------',
    'VISION & NOTES',
    '----------------------------------------',
    config.vision || 'No additional vision notes provided.',
    '\n========================================',
    `Submitted on: ${new Date().toLocaleString()}`,
    '========================================'
  ].join('\n');

  const body = encodeURIComponent(bodyText);
  return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Generate structured Email / Gmail dispatch link for Contact Section
 */
export function generateContactEmailLink(formData: {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}): string {
  const subject = encodeURIComponent(`[KAYORA Contact] New Inquiry from ${formData.name} (${formData.projectType})`);
  
  const bodyText = [
    '========================================',
    'KAYORA STUDIO — DIRECT CONTACT INQUIRY',
    '========================================\n',
    `Name: ${formData.name}`,
    `Email Address: ${formData.email}`,
    `Phone / WhatsApp: ${formData.phone || 'Not provided'}`,
    `Project Type: ${formData.projectType}\n`,
    '----------------------------------------',
    'PROJECT MESSAGE & VISION',
    '----------------------------------------',
    formData.message,
    '\n========================================',
    `Submitted on: ${new Date().toLocaleString()}`,
    '========================================'
  ].join('\n');

  const body = encodeURIComponent(bodyText);
  return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Dialer direct link
 */
export const DIALER_LINK = `tel:${PHONE_NUMBER}`;
