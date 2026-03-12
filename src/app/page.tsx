'use client';

import React, { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Heart,
  MapPin,
  Users,
  Shirt,
  Map as MapIcon,
  Activity,
  CheckCircle,
  Menu,
  X,
  Download,
  ArrowRight,
  Briefcase,
  Info,
  Table as TableIcon,
  Check,
  Minus,
  Image as ImageIcon,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';

import { HERO, comparativeData, experiencesData, inventoryData, levelsData } from '@/data/content';
import type { Experience, InventoryItem, Level } from '@/data/content';
import { CONTACT } from '@/data/contact';
import { downloadComparativeCSV } from '@/lib/downloads';

// --- COMPONENTES BASE ---

type BentoProps = {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
};

const Bento = ({ children, className = '', noPadding = false, onClick }: BentoProps) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-[2rem] border border-gray-100/80 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.04)] flex flex-col overflow-hidden relative transition-all duration-300 ${
      onClick
        ? 'cursor-pointer hover:shadow-[0_8px_30px_-4px_rgba(220,38,38,0.12)] hover:-translate-y-1'
        : ''
    } ${noPadding ? '' : 'p-8 md:p-10'} ${className}`}
  >
    {children}
  </div>
);

type SectionTitleProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'center' | 'left';
  dark?: boolean;
};

const SectionTitle = ({ title, subtitle, align = 'center', dark = false }: SectionTitleProps) => (
  <div className={`mb-16 max-w-4xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <h2
      className={`text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 leading-tight ${
        dark ? 'text-white' : 'text-gray-900'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`text-xl md:text-2xl font-medium leading-relaxed ${
          dark ? 'text-gray-400' : 'text-gray-500'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

type AssetCardProps = {
  icon: LucideIcon;
  title: string;
  category: string;
  imgSrc: string;
  onClick?: () => void;
};

const AssetCard = ({ icon: Icon, title, category, imgSrc, onClick }: AssetCardProps) => (
  <Bento noPadding onClick={onClick} className="group cursor-pointer h-[320px]">
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
    </div>
    <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
      <div className="w-12 h-12 rounded-xl bg-red-600/90 backdrop-blur-sm flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <span className="text-red-400 text-xs font-bold uppercase tracking-widest mb-2 block">{category}</span>
      <h3 className="text-2xl font-black leading-tight mb-1">{title}</h3>
      <span className="text-xs font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 mt-2">
        Ver Renders y Detalles <ArrowRight className="w-3 h-3" />
      </span>
    </div>
  </Bento>
);

// --- MODALES ---

type ComparisonTableModalProps = { isOpen: boolean; onClose: () => void };

const ComparisonTableModal = ({ isOpen, onClose }: ComparisonTableModalProps) => {
  if (!isOpen) return null;

  const renderCellData = (data: string) => {
    if (data === '✓') return <Check className="w-5 h-5 text-green-600 mx-auto" />;
    if (data === '✗') return <Minus className="w-5 h-5 text-gray-300 mx-auto" />;
    return <span className="text-gray-700 font-medium">{data}</span>;
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <div className="p-6 md:p-8 flex items-center justify-between border-b border-gray-100 bg-white rounded-t-[2rem] z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
              <TableIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">Comparativa de Beneficios</h2>
              <p className="text-sm font-medium text-gray-500">Matriz detallada de activos comerciales</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => downloadComparativeCSV(comparativeData)}
              className="hidden md:flex bg-red-50 hover:bg-red-100 text-red-700 px-5 py-2.5 rounded-xl font-bold text-sm items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" /> Descargar tabla (CSV)
            </button>
            <button onClick={onClose} className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="md:hidden p-4 border-b border-gray-100 bg-gray-50 shrink-0">
          <button
            onClick={() => downloadComparativeCSV(comparativeData)}
            className="w-full bg-red-600 text-white px-5 py-3 rounded-xl font-bold text-sm flex justify-center items-center gap-2"
          >
            <Download className="w-4 h-4" /> Descargar tabla (CSV)
          </button>
        </div>

        <div className="overflow-auto flex-grow px-6 md:px-8 pb-6 md:pb-8 pt-0">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-white">
              <tr>
                <th className="sticky top-0 bg-white z-20 p-4 pt-6 border-b-2 border-gray-200 text-sm font-bold text-gray-400 uppercase tracking-widest w-1/3 shadow-[0_-10px_0_white]">
                  Beneficio o Activo
                </th>
                <th className="sticky top-0 bg-white z-20 p-4 pt-6 border-b-2 border-red-600 text-sm font-black text-red-700 uppercase tracking-widest text-center shadow-[0_-10px_0_white]">
                  Presenting
                </th>
                <th className="sticky top-0 bg-white z-20 p-4 pt-6 border-b-2 border-red-400 text-sm font-black text-red-600 uppercase tracking-widest text-center shadow-[0_-10px_0_white]">
                  AAA
                </th>
                <th className="sticky top-0 bg-white z-20 p-4 pt-6 border-b-2 border-gray-800 text-sm font-black text-gray-900 uppercase tracking-widest text-center shadow-[0_-10px_0_white]">
                  AA
                </th>
                <th className="sticky top-0 bg-white z-20 p-4 pt-6 border-b-2 border-gray-300 text-sm font-black text-gray-600 uppercase tracking-widest text-center shadow-[0_-10px_0_white]">
                  Regional
                </th>
              </tr>
            </thead>
            <tbody>
              {comparativeData.map((row, idx) => (
                <tr key={idx} className="hover:bg-red-50/50 transition-colors border-b border-gray-100 last:border-0">
                  <td className="p-4 text-sm font-bold text-gray-900 bg-white/50">{row.beneficio}</td>
                  <td className="p-4 text-sm text-center">{renderCellData(row.presenting)}</td>
                  <td className="p-4 text-sm text-center">{renderCellData(row.aaa)}</td>
                  <td className="p-4 text-sm text-center">{renderCellData(row.aa)}</td>
                  <td className="p-4 text-sm text-center">{renderCellData(row.regional)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

type ExperienceModalProps = { exp: Experience | null; onClose: () => void };

const ExperienceModal = ({ exp, onClose }: ExperienceModalProps) => {
  if (!exp) return null;
  const Icon = exp.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full transition-colors z-20"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="relative h-64 md:h-80 w-full bg-gray-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={exp.img} alt={exp.title} className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/30 flex items-center gap-2">
            <Info className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">Imagen de carácter ilustrativo</span>
          </div>
          <div className="absolute bottom-8 left-8 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-black text-white">{exp.title}</h2>
          </div>
        </div>

        <div className="p-8 md:p-10 flex flex-col md:flex-row gap-10">
          <div className="flex-1">
            <h3 className="text-2xl font-black text-gray-900 mb-4 border-b border-gray-100 pb-4">
              ¿Por qué es clave para tu marca?
            </h3>
            <p className="text-gray-600 font-medium text-lg leading-relaxed mb-8">{exp.whyIsGood}</p>
          </div>

          <div className="w-full md:w-1/3 bg-gray-50 rounded-2xl p-6 border border-gray-100 h-fit">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Sectores Recomendados</h4>
            <div className="flex flex-wrap gap-2">
              {exp.sectors.map((sector, idx) => (
                <span
                  key={idx}
                  className="bg-white border border-gray-200 text-gray-700 text-sm font-bold px-3 py-1.5 rounded-lg shadow-sm"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type BenefitModalProps = { level: Level | null; onClose: () => void };

const BenefitModal = ({ level, onClose }: BenefitModalProps) => {
  if (!level) return null;
  const Icon = level.icon;
  const includedExperiences = experiencesData.filter((exp) => exp.levels.includes(level.id));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-5xl max-h-[95vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-20"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className={`p-8 md:p-12 border-t-8 ${level.borderColor}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-gray-100">
            <div className="flex items-center gap-5">
              <div
                className={`w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100 ${level.iconColor}`}
              >
                <Icon className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-4xl md:text-5xl font-black text-gray-900">{level.name}</h3>
                  {level.tag && (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold tracking-widest uppercase">
                      {level.tag}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mt-2">
                  {level.coverage} • {level.states}
                </p>
              </div>
            </div>
            <div className="text-left md:text-right bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Inversión Requerida</p>
              <p className="text-3xl font-black text-gray-900">{level.price}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-black text-gray-900 mb-6">Beneficios Contractuales</h4>
              <ul className="space-y-4">
                {level.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <CheckCircle className={`w-6 h-6 flex-shrink-0 mt-0.5 ${level.iconColor}`} />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <Activity className="w-6 h-6 text-gray-400" /> Catálogo de Experiencias
              </h4>
              <p className="text-gray-500 font-medium text-sm mb-6">
                Activos experienciales y relacionales incluidos o accesibles bajo este nivel de inversión.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {includedExperiences.length > 0 ? (
                  includedExperiences.map((exp, idx) => {
                    const ExpIcon = exp.icon;
                    return (
                      <div key={idx} className="group relative h-32 rounded-xl overflow-hidden shadow-sm border border-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={exp.img}
                          alt={exp.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-3 w-full">
                          <div className="flex items-center gap-2">
                            <ExpIcon className="w-4 h-4 text-white" />
                            <p className="text-white font-bold text-sm leading-tight">{exp.title}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-gray-400 italic text-sm">Este nivel no incluye Naming Rights experienciales directos.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type InventoryModalProps = { item: InventoryItem | null; onClose: () => void };

const InventoryModal = ({ item, onClose }: InventoryModalProps) => {
  if (!item) return null;
  const Icon = item.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-5xl max-h-[95vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full transition-colors z-20"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="relative h-64 md:h-80 w-full bg-gray-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.imgSrc} alt={item.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-red-400 text-sm font-bold uppercase tracking-widest">{item.category}</span>
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">{item.title}</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Valor de Marca</h3>
              <p className="text-gray-600 font-medium text-lg leading-relaxed">{item.description}</p>
            </div>

            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Especificaciones</h3>
              <ul className="space-y-4">
                {item.specs.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-400" />
                    <span className="text-gray-700 font-medium">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-10">
            <h3 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-gray-400" /> Renders y Referencias Visuales
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {item.renders.map((render, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 group">
                  <div className="h-64 relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={render.img}
                      alt={render.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
                      <Info className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-800 text-xs font-bold uppercase tracking-wider">Placeholder</span>
                    </div>
                  </div>
                  <div className="p-4 bg-white border-t border-gray-100">
                    <p className="font-bold text-gray-900 text-center">{render.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SECCIONES ---

const HeroSection = ({ onDownloadTable }: { onDownloadTable: () => void }) => (
  <section id="inicio" className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
    <Bento noPadding className="min-h-[85vh] flex flex-col justify-end relative bg-gray-900">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO.heroImg}
        alt={String(HERO.titleTop)}
        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>

      <div className="absolute top-0 right-0 p-12 opacity-5 hidden lg:block">
        <MapIcon className="w-96 h-96 text-white" strokeWidth={0.5} />
      </div>

      <div className="relative z-10 p-8 md:p-16 lg:p-20 w-full max-w-5xl">
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="px-4 py-2 rounded-full bg-red-600 text-white text-xs font-bold tracking-widest uppercase shadow-lg">
            {HERO.badge1}
          </span>
          <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 text-xs font-bold tracking-widest uppercase">
            {HERO.badge2}
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05] tracking-tighter mb-8">
          {HERO.titleTop} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">{HERO.titleAccent}</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 font-medium max-w-3xl mb-12 leading-relaxed">{HERO.subtitle}</p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button
            onClick={() => document.getElementById('inventario')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:-translate-y-1"
          >
            Ver inventario <ArrowRight className="w-5 h-5" />
          </button>

          {/* Reemplazo del botón "Descargar dossier" */}
          <button
            onClick={onDownloadTable}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" /> Descargar tabla de patrocinios
          </button>
        </div>
      </div>
    </Bento>
  </section>
);

const PlatformSection = () => (
  <section id="plataforma" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20">
    <SectionTitle
      title="Más que presencia, una plataforma integral"
      subtitle="El patrocinio se construye sobre activos físicos, digitales, experienciales, relacionales y de impacto."
    />
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {[
        { title: 'Físicos', icon: Shirt, desc: 'Playera, kit bag, número, arco y ruta.', bg: 'bg-white' },
        { title: 'Digitales', icon: Users, desc: 'Contenido, landing page, y leads.', bg: 'bg-white' },
        { title: 'Experienciales', icon: Activity, desc: 'Warm Up, Recovery y Kids Race.', bg: 'bg-white' },
        { title: 'Relacionales', icon: Briefcase, desc: 'Hospitality y VIP Start Box.', bg: 'bg-white' },
        { title: 'Impacto', icon: Heart, desc: 'Reporte RSE y métricas sociales.', bg: 'bg-red-600' },
      ].map((item, i) => {
        const IconItem = item.icon;
        const isImpact = item.bg === 'bg-red-600';
        return (
          <div
            key={i}
            className={`${item.bg} rounded-[2rem] p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center`}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${isImpact ? 'bg-red-500' : 'bg-gray-50'}`}>
              <IconItem className={`w-8 h-8 ${isImpact ? 'text-white' : 'text-red-600'}`} />
            </div>
            <h4 className={`text-xl font-black mb-3 ${isImpact ? 'text-white' : 'text-gray-900'}`}>{item.title}</h4>
            <p className={`text-sm font-medium ${isImpact ? 'text-red-100' : 'text-gray-500'}`}>{item.desc}</p>
          </div>
        );
      })}
    </div>
  </section>
);

type InventorySectionProps = { onSelectInventory: (item: InventoryItem) => void };
const InventorySection = ({ onSelectInventory }: InventorySectionProps) => (
  <section
    id="inventario"
    className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20 bg-gray-50 rounded-[3rem] my-12"
  >
    <SectionTitle
      title="Inventario Comercial Premium"
      subtitle="Haz clic sobre cada activo para visualizar renders, especificaciones y valor para tu marca."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {inventoryData.map((item) => (
        <AssetCard
          key={item.id}
          icon={item.icon}
          title={item.title}
          category={item.category}
          imgSrc={item.imgSrc}
          onClick={() => onSelectInventory(item)}
        />
      ))}
    </div>
  </section>
);

type LevelsSectionProps = {
  onSelectLevel: (level: Level) => void;
  onOpenTable: () => void;
};

const LevelsSection = ({ onSelectLevel, onOpenTable }: LevelsSectionProps) => (
  <section id="niveles" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20">
    <SectionTitle title="Arquitectura Comercial" subtitle="Niveles de inversión diseñados para cumplir objetivos estratégicos." />
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      {levelsData.map((level) => {
        const IconLevel = level.icon;
        return (
          <Bento key={level.id} onClick={() => onSelectLevel(level)} className={`bg-white border-t-8 ${level.borderColor} group`}>
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-black mb-2 text-gray-900 group-hover:text-red-600 transition-colors">
                    {level.name}
                  </h3>
                  {level.tag && (
                    <span className="inline-block px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold tracking-widest uppercase">
                      {level.tag}
                    </span>
                  )}
                </div>
                <IconLevel className={`w-8 h-8 ${level.iconColor}`} />
              </div>
              <div className="mb-8">
                <p className="text-sm uppercase tracking-widest font-bold text-gray-400 mb-1">Inversión</p>
                <p className="text-4xl lg:text-5xl font-black text-gray-900">
                  {level.price.replace(' MDP', '').replace('k', '')}
                  <span className="text-2xl text-gray-500">{level.price.includes('MDP') ? 'MDP' : 'k'}</span>
                </p>
              </div>
              <div className="space-y-4 mb-8 flex-grow">
                <p className="flex items-center gap-2 font-medium text-gray-600">
                  <MapPin className={`w-5 h-5 ${level.iconColor}`} /> {level.coverage}
                </p>
                <p className="flex items-center gap-2 font-medium text-gray-600">
                  <Users className={`w-5 h-5 ${level.iconColor}`} /> {level.states}
                </p>
              </div>
              <div className="border-t border-gray-100 pt-6 mt-auto">
                <p className="text-sm font-medium text-gray-500 mb-4">{level.summary}</p>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1 group-hover:text-red-600 transition-colors">
                  Ver beneficios detallados <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Bento>
        );
      })}
    </div>

    <div className="flex justify-center">
      <button
        onClick={onOpenTable}
        className="bg-white hover:bg-red-50 text-gray-900 hover:text-red-700 border border-gray-200 hover:border-red-200 px-8 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow-lg group"
      >
        <TableIcon className="w-6 h-6 text-gray-400 group-hover:text-red-600 transition-colors" />
        Ver Comparativa de Beneficios Extendida
      </button>
    </div>
  </section>
);

type PremiumAssetsSectionProps = { onSelectExp: (exp: Experience) => void };

const PremiumAssetsSection = ({ onSelectExp }: PremiumAssetsSectionProps) => (
  <section id="premium" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20 bg-gray-50 rounded-[3rem] my-12">
    <SectionTitle
      title="Catálogo de Experiencias Exclusivas"
      subtitle="Haz clic en cada activo para descubrir su valor comercial, retorno para la marca y sectores ideales."
    />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {experiencesData.map((act) => {
        const IconAct = act.icon;
        return (
          <Bento key={act.id} onClick={() => onSelectExp(act)} className="flex flex-col items-center text-center justify-center group">
            <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
              <IconAct className="w-10 h-10 text-red-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <h4 className="text-xl font-black text-gray-900 group-hover:text-red-600 transition-colors">{act.title}</h4>
            <span className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-widest group-hover:underline">Ver detalle</span>
          </Bento>
        );
      })}
    </div>
  </section>
);

const ROISection = () => (
  <section id="retorno" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20 bg-gray-900 text-white rounded-[3rem] my-12">
    <SectionTitle title="Retorno de Inversión" subtitle="Resultados tangibles comerciales y de reputación corporativa." dark />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: 'Exposición Nacional', desc: 'Impacto simultáneo y masivo en medios y vía pública en 32 estados.', value: '100%' },
        { title: 'Contacto Directo', desc: 'Activación y sampling frente a más de 60,000 participantes AB/C+.', value: '+60k' },
        { title: 'Generación de Leads', desc: 'Captación de datos vía Opt-in digital durante el registro al evento.', value: 'Data' },
        { title: 'Tráfico Digital', desc: 'Derivación de tráfico desde plataformas institucionales hacia tu marca.', value: 'Web' },
        { title: 'Contenido Co-branded', desc: 'Licencia para usar las imágenes y activos del evento en tu propia publicidad.', value: 'Owned' },
        { title: 'Impacto Social (RSE)', desc: 'Justificación corporativa blindada mediante reportes de impacto real.', value: 'RSE' },
      ].map((roi, i) => (
        <div key={i} className="border-t border-gray-800 pt-6">
          <div className="text-red-500 font-black text-4xl mb-2">{roi.value}</div>
          <h4 className="text-xl font-bold mb-2 text-white">{roi.title}</h4>
          <p className="text-gray-400 font-medium">{roi.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const ContactSection = () => {
  const waNumber = CONTACT.whatsapp.replace(/[^0-9]/g, '');
  const waText = encodeURIComponent(CONTACT.whatsappMessage);
  const waHref = `https://wa.me/${waNumber}?text=${waText}`;

  return (
    <section id="contacto" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto scroll-mt-20">
      <SectionTitle title={CONTACT.title} subtitle={CONTACT.subtitle} />

      <Bento className="bg-gray-50 border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white border border-gray-100 p-6 md:p-8">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Contacto directo</p>
              <h3 className="text-3xl font-black text-gray-900 mb-6">{CONTACT.name}</h3>

              <div className="space-y-4">
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 font-bold text-gray-800 hover:text-red-700 transition-colors">
                  <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100">
                    <Mail className="w-5 h-5 text-red-600" />
                  </span>
                  {CONTACT.email}
                </a>

                <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 font-bold text-gray-800 hover:text-red-700 transition-colors">
                  <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100">
                    <Phone className="w-5 h-5 text-red-600" />
                  </span>
                  {CONTACT.phone}
                </a>

                <a href={waHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold text-gray-800 hover:text-red-700 transition-colors">
                  <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100">
                    <MessageCircle className="w-5 h-5 text-red-600" />
                  </span>
                  WhatsApp: {CONTACT.whatsapp}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-red-600 text-white p-6 md:p-8 h-full flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-100">Acción rápida</p>
                <h4 className="text-2xl font-black mt-3">¿Te mando la tabla y opciones?</h4>
                <p className="text-red-100 font-medium mt-4">
                  Este bloque está pensado para que lo edites fácil. Reemplaza texto / links en <span className="font-black">src/data/contact.ts</span>.
                </p>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="mt-8 bg-white text-gray-900 hover:bg-red-50 px-5 py-4 rounded-xl font-black flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> {CONTACT.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </Bento>
    </section>
  );
};

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [selectedLevelModal, setSelectedLevelModal] = useState<Level | null>(null);
  const [selectedExpModal, setSelectedExpModal] = useState<Experience | null>(null);
  const [selectedInventoryModal, setSelectedInventoryModal] = useState<InventoryItem | null>(null);
  const [showTableModal, setShowTableModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Inventario', id: 'inventario' },
    { name: 'Niveles', id: 'niveles' },
    { name: 'Experiencias', id: 'premium' },
    { name: 'Retorno', id: 'retorno' },
    { name: 'Contacto', id: 'contacto' },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-200">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('inicio')}>
              <div className="w-10 h-10 relative flex-shrink-0 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                <div className="absolute w-5 h-1.5 bg-white"></div>
                <div className="absolute w-1.5 h-5 bg-white"></div>
              </div>
              <div className={`hidden sm:block transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                <span className="font-black text-xl leading-none block">
                  TMSV <span className="text-red-600">2026</span>
                </span>
                <span
                  className={`font-bold text-[10px] tracking-[0.2em] block uppercase ${
                    scrolled ? 'text-gray-500' : 'text-gray-300'
                  }`}
                >
                  Patrocinios
                </span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-bold hover:text-red-600 transition-colors uppercase tracking-wider ${
                    scrolled ? 'text-gray-600' : 'text-gray-200'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`focus:outline-none p-2 ${scrolled ? 'text-gray-900' : 'text-white'}`}
              >
                {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden pb-4 pt-2">
              <div className="flex flex-col gap-2 bg-white/95 backdrop-blur-md border border-gray-100 rounded-2xl p-3 shadow-sm">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left px-4 py-3 rounded-xl font-bold text-gray-800 hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* MODALES */}
      <InventoryModal item={selectedInventoryModal} onClose={() => setSelectedInventoryModal(null)} />
      <ExperienceModal exp={selectedExpModal} onClose={() => setSelectedExpModal(null)} />
      <BenefitModal level={selectedLevelModal} onClose={() => setSelectedLevelModal(null)} />
      <ComparisonTableModal isOpen={showTableModal} onClose={() => setShowTableModal(false)} />

      {/* CONTENIDO */}
      <main>
        <HeroSection onDownloadTable={() => downloadComparativeCSV(comparativeData)} />
        <PlatformSection />
        <InventorySection onSelectInventory={(item) => setSelectedInventoryModal(item)} />
        <LevelsSection onSelectLevel={(level) => setSelectedLevelModal(level)} onOpenTable={() => setShowTableModal(true)} />
        <PremiumAssetsSection onSelectExp={(exp) => setSelectedExpModal(exp)} />
        <ROISection />
        <ContactSection />
      </main>

      <footer className="bg-gray-950 text-white py-12 border-t border-gray-900">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">© 2026 Cruz Roja Mexicana I.A.P. Documento de uso comercial e institucional.</p>
        </div>
      </footer>
    </div>
  );
}
