
import React from 'react';
import { 
  Home, ShoppingCart, Utensils, Car, Coffee, 
  Gamepad, HeartPulse, GraduationCap, Briefcase, 
  TrendingUp, PlusCircle, LayoutDashboard, Settings,
  History, Download
} from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'housing', name: 'Moradia', icon: 'Home', color: '#3b82f6' },
  { id: 'food', name: 'Alimentação', icon: 'Utensils', color: '#f59e0b' },
  { id: 'transport', name: 'Transporte', icon: 'Car', color: '#ef4444' },
  { id: 'entertainment', name: 'Lazer', icon: 'Gamepad', color: '#8b5cf6' },
  { id: 'health', name: 'Saúde', icon: 'HeartPulse', color: '#10b981' },
  { id: 'education', name: 'Educação', icon: 'GraduationCap', color: '#06b6d4' },
  { id: 'salary', name: 'Salário', icon: 'Briefcase', color: '#22c55e' },
  { id: 'investment', name: 'Investimento', icon: 'TrendingUp', color: '#ec4899' },
  { id: 'others', name: 'Outros', icon: 'PlusCircle', color: '#64748b' },
];

export const ICON_MAP: Record<string, any> = {
  Home, ShoppingCart, Utensils, Car, Coffee, 
  Gamepad, HeartPulse, GraduationCap, Briefcase, 
  TrendingUp, PlusCircle, LayoutDashboard, Settings,
  History, Download
};
