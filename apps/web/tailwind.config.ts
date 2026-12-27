import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#10243A', ocean:'#087E8B', sand:'#F5F3EE', gold:'#D6A84F' }, boxShadow:{soft:'0 16px 50px rgba(16,36,58,.09)'} } }, plugins: [] };
export default config;
