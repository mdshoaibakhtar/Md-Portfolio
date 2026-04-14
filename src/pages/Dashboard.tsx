import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export const Dashboard = () => {
  const projects = [
    {
      id: '1',
      name: 'E-commerce Redesign',
      status: 'In Progress',
      progress: 65,
      nextMilestone: 'Payment Gateway Integration',
      dueDate: '2024-05-15'
    },
    {
      id: '2',
      name: 'Mobile App API',
      status: 'Completed',
      progress: 100,
      nextMilestone: 'Project Handoff',
      dueDate: '2024-04-10'
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Client Dashboard</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Welcome back! Here are your project updates.</p>
        </div>
        <Badge variant="outline" className="px-4 py-1">Active Client</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6 flex items-center">
            <div className="p-3 bg-blue-600 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Active Projects</p>
              <p className="text-2xl font-bold dark:text-white">1</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
          <CardContent className="p-6 flex items-center">
            <div className="p-3 bg-emerald-600 rounded-lg mr-4">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Completed</p>
              <p className="text-2xl font-bold dark:text-white">5</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-6 flex items-center">
            <div className="p-3 bg-purple-600 rounded-lg mr-4">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Invoices</p>
              <p className="text-2xl font-bold dark:text-white">2 Pending</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-2xl font-bold dark:text-white mb-6">Current Projects</h2>
      <div className="space-y-6">
        {projects.map((project) => (
          <Card key={project.id} className="border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl dark:text-white">{project.name}</CardTitle>
                <p className="text-sm text-neutral-500">Due Date: {project.dueDate}</p>
              </div>
              <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                {project.status}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="dark:text-neutral-400">Overall Progress</span>
                    <span className="font-bold dark:text-white">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                <div className="flex items-start p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold dark:text-white">Next Milestone</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{project.nextMilestone}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
