"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Database, GraduationCap, Zap, Clock, Star, Box, Plus, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { usePromptStore } from "@/store/usePromptStore";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { SYSTEM_COLORS } from "@/components/forge/system-schemas";

export default function Home() {
  const { prompts, skills } = usePromptStore();
  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Hola");

  // Hydration fix & Greeting
  useEffect(() => {
    setMounted(true);
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Buenos días");
    else if (hour < 20) setGreeting("Buenas tardes");
    else setGreeting("Buenas noches");
  }, []);

  const stats = [
    {
      label: "Bóveda",
      value: mounted ? prompts.length : 0,
      icon: Database,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      desc: "Prompts guardados"
    },
    {
      label: "Favoritos",
      value: mounted ? prompts.filter(p => p.isFavorite).length : 0,
      icon: Star,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      desc: "Tus mejores creaciones"
    },
    {
      label: "Skills",
      value: mounted ? skills.length : 0,
      icon: Box,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      desc: "Herramientas configuradas"
    },
  ];

  const recentPrompts = mounted ? [...prompts].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5) : [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6">
        <div>
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium uppercase tracking-wider">Nexus Prompt Studio</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">{greeting}, Arquitecto.</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            ¿Qué vas a construir hoy?
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/forge">
            <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
              <Plus className="h-5 w-5 mr-2" />
              Nuevo Prompt
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Card key={i} className="border-muted/50 overflow-hidden relative group hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{stat.desc}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Main Column: Systems Shortcuts */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Sistemas de Ingeniería
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/forge?system=ROCKET" className="block h-full">
              <Card className="h-full hover:border-orange-500/50 hover:bg-orange-500/5 transition-all cursor-pointer group border-muted/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-orange-600 dark:text-orange-400">
                    <span className="text-2xl">🚀</span>
                    ROCKET
                  </CardTitle>
                  <CardDescription>El estándar para productividad y código.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Rol • Objetivo • Contexto • Restricciones • Expectativas • Tono
                </CardContent>
              </Card>
            </Link>

            <Link href="/forge?system=CO-STAR" className="block h-full">
              <Card className="h-full hover:border-purple-500/50 hover:bg-purple-500/5 transition-all cursor-pointer group border-muted/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-purple-600 dark:text-purple-400">
                    <span className="text-2xl">⭐</span>
                    CO-STAR
                  </CardTitle>
                  <CardDescription>Estrategia y Negocios.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Contexto • Objetivo • Estilo • Tono • Audiencia • Respuesta
                </CardContent>
              </Card>
            </Link>

            <Link href="/forge?system=7-PILLARS" className="block h-full">
              <Card className="h-full hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all cursor-pointer group border-muted/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400">
                    <span className="text-2xl">🎨</span>
                    7-PILLARS
                  </CardTitle>
                  <CardDescription>Imágenes (Midjourney/DALL-E).</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Sujeto • Medio • Entorno • Iluminación • Color • Composición...
                </CardContent>
              </Card>
            </Link>

            <Link href="/skills" className="block h-full">
              <Card className="h-full hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all cursor-pointer group border-muted/60 bg-gradient-to-br from-emerald-500/5 to-transparent">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                    <span className="text-2xl">🧩</span>
                    Skill Studio
                  </CardTitle>
                  <CardDescription>Crea Herramientas (MCP).</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Diseña herramientas para conectar tu IA con el mundo real.
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* Sidebar Column: Recent Activity */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              Actividad Reciente
            </h2>
            <Link href="/vault" className="text-xs text-primary hover:underline">
              Ver todo
            </Link>
          </div>

          <Card className="h-fit">
            <CardContent className="p-0">
              {recentPrompts.length > 0 ? (
                <div className="divide-y">
                  {recentPrompts.map(p => (
                    <Link key={p.id} href={`/forge?system=${p.system}&edit=${p.id}`}>
                      <div className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">{p.title}</h4>
                          <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">
                            {new Date(p.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className={`text-[10px] px-1 py-0 h-5 ${SYSTEM_COLORS[p.system]}`}>
                            {p.system}
                          </Badge>
                          {p.isFavorite && <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <Database className="h-8 w-8 mx-auto mb-2 opacity-20" />
                  <p>No hay actividad aún.</p>
                  <Link href="/forge">
                    <Button variant="link" size="sm" className="mt-2">Crear primer prompt</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-900/10 to-purple-900/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                Academia Nexus
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-4">
                Domina el arte del Prompt Engineering con nuestras guías avanzadas.
              </p>
              <Link href="/academia">
                <Button variant="outline" size="sm" className="w-full bg-background/50">
                  Ir a la Academia
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
