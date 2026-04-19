import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Loader2, Sparkles } from 'lucide-react';
import { Card, Button, Select } from './ui.jsx';

export default function IntentRecipesTab({ recipe, setRecipe }) {
  const [isActivating, setIsActivating] = useState(false);
  const [localRecipe, setLocalRecipe] = useState(recipe);

  const handleActivate = () => {
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      setRecipe({ ...localRecipe, active: true });
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8 text-center border-b border-slate-200 pb-5">
        <div className="flex justify-center mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm">
            <Target size={24} />
          </div>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Intent Recipes</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
          Define the operational shifts the AI agent should monitor across your target accounts.
        </p>
      </div>

      <Card className="p-8 shadow-sm border-slate-200">
        <div className="space-y-6 mb-8">
          <Select 
            label="Our Product:"
            options={["HubSpot", "AWS", "Capacitor"]}
            value={localRecipe.sell}
            onChange={(e) => setLocalRecipe({ ...localRecipe, sell: e.target.value })}
          />
          
          <Select 
            label="Incumbent to Replace:"
            options={["Salesforce", "Google Cloud", "React Native"]}
            value={localRecipe.replace}
            onChange={(e) => setLocalRecipe({ ...localRecipe, replace: e.target.value })}
          />
          
          <Select 
            label="Target Persona:"
            options={["CRM Administrator", "Cloud Architect", "Mobile Lead"]}
            value={localRecipe.buyer}
            onChange={(e) => setLocalRecipe({ ...localRecipe, buyer: e.target.value })}
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <Button 
            className="w-full h-11 text-sm font-semibold shadow-sm" 
            onClick={handleActivate}
            disabled={isActivating || recipe.active || !localRecipe.sell || !localRecipe.replace || !localRecipe.buyer}
          >
            {isActivating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Initializing Reasoning Engine...
              </>
            ) : recipe.active && recipe.sell === localRecipe.sell && recipe.replace === localRecipe.replace && recipe.buyer === localRecipe.buyer ? (
              <>
                <Sparkles size={16} className="mr-2 text-indigo-300" />
                Recipe Active & Tracking
              </>
            ) : (
              'Save Recipe & Activate Tracker'
            )}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
