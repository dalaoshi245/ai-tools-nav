"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const tabsVariants = cva(
  "inline-flex items-center justify-center rounded-lg p-1 text-muted-foreground",
  {
    variants: {
      variant: {
        default: "bg-muted",
        ghost: "bg-transparent",
        pills: "bg-transparent gap-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
  variant: "default" | "ghost" | "pills";
}

const TabsContext = React.createContext<TabsContextType | null>(null);

function useTabs() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("useTabs must be used within a Tabs");
  }
  return context;
}

interface TabsProps extends VariantProps<typeof tabsVariants> {
  children: React.ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

function Tabs({ 
  children, 
  value: controlledValue, 
  defaultValue = "", 
  onValueChange,
  variant = "default",
  className 
}: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  
  const value = controlledValue ?? internalValue;
  const handleValueChange = onValueChange ?? setInternalValue;

  return (
    <TabsContext.Provider value={{ value, onValueChange: handleValueChange, variant: variant ?? "default" }}>
      <div className={className}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

function TabsList({ children, className }: TabsListProps) {
  const { variant } = useTabs();
  
  return (
    <div className={cn(tabsVariants({ variant }), className)}>
      {children}
    </div>
  );
}

interface TabsTriggerProps {
  children: React.ReactNode;
  value: string;
  className?: string;
  disabled?: boolean;
}

function TabsTrigger({ children, value, className, disabled }: TabsTriggerProps) {
  const { value: selectedValue, onValueChange, variant } = useTabs();
  const isSelected = selectedValue === value;

  const triggerStyles = variant === "pills" 
    ? cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
        isSelected 
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
          : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground",
        disabled && "pointer-events-none opacity-50",
        className
      )
    : cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isSelected 
          ? "bg-background text-foreground shadow-sm" 
          : "hover:bg-background/50 hover:text-foreground",
        disabled && "pointer-events-none opacity-50",
        className
      );

  return (
    <button
      className={triggerStyles}
      onClick={() => onValueChange(value)}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

interface TabsContentProps {
  children: React.ReactNode;
  value: string;
  className?: string;
}

function TabsContent({ children, value, className }: TabsContentProps) {
  const { value: selectedValue } = useTabs();
  
  if (selectedValue !== value) return null;

  return (
    <div className={cn("mt-4 animate-fade-in", className)}>
      {children}
    </div>
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
