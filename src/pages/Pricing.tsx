import React from 'react';
import { pricingPlans } from '@/services/mockData';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export const Pricing = () => {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6">Service Packages</h1>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          Transparent pricing for high-quality development services. Choose the plan that fits your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.id}
            className={`flex flex-col border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 ${
              plan.category === 'standard' ? 'ring-2 ring-blue-600 scale-105 z-10' : ''
            }`}
          >
            <CardHeader>
              <CardTitle className="text-2xl dark:text-white">{plan.name}</CardTitle>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold dark:text-white">{plan.price}</span>
                <span className="ml-1 text-neutral-500">/project</span>
              </div>
              <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm">
                {plan.description}
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                    <span className="text-neutral-600 dark:text-neutral-400 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className={`w-full ${
                  plan.category === 'standard' ? 'bg-blue-600 hover:bg-blue-700' : ''
                }`}
                variant={plan.category === 'standard' ? 'default' : 'outline'}
              >
                Get Started
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
