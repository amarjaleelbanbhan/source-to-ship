'use client'
import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'
import type { LiveLesson } from '@/course/live'

type WorkbenchProps = { id: LiveLesson }
type Family = Partial<Record<LiveLesson, ComponentType>>

function selectWorkbench(family: Family) {
  return function Workbench({ id }: WorkbenchProps) {
    const Component = family[id]
    if (!Component) throw new Error('No workbench in family for ' + id)
    return <Component />
  }
}

const ReferenceWorkbenches = dynamic(() => import('./reference-workbenches').then(module => selectWorkbench(module.workbenches)))
const FirstProgram = dynamic(() => import('./first-program').then(module => selectWorkbench(module.workbenches)))
const AgentContext = dynamic(() => import('./agent-context').then(module => selectWorkbench(module.workbenches)))
const WebWorkbenches = dynamic(() => import('./web-workbenches').then(module => selectWorkbench(module.workbenches)))
const Foundations = dynamic(() => import('./foundations').then(module => selectWorkbench(module.workbenches)))
const PlanningWorkbenches = dynamic(() => import('./planning-workbenches').then(module => selectWorkbench(module.workbenches)))
const EngineeringWorkbenches = dynamic(() => import('./engineering-workbenches').then(module => selectWorkbench(module.workbenches)))
const QualityWorkbenches = dynamic(() => import('./quality-workbenches').then(module => selectWorkbench(module.workbenches)))
const ReleaseWorkbenches = dynamic(() => import('./release-workbenches').then(module => selectWorkbench(module.workbenches)))

const families = {
  '01.01': ReferenceWorkbenches, '04.04': ReferenceWorkbenches, '11.02': ReferenceWorkbenches, '20.01': ReferenceWorkbenches, '20.02': ReferenceWorkbenches, '20.03': ReferenceWorkbenches,
  '01.02': FirstProgram, '01.03': FirstProgram, '01.04': FirstProgram,
  '11.01': AgentContext, '11.03': AgentContext,
  '04.01': WebWorkbenches, '04.02': WebWorkbenches, '04.03': WebWorkbenches, '04.05': WebWorkbenches,
  '02.01': Foundations, '02.02': Foundations, '02.03': Foundations, '02.04': Foundations, '02.05': Foundations, '03.01': Foundations, '03.02': Foundations, '03.03': Foundations, '03.04': Foundations, '03.05': Foundations, '03.06': Foundations,
  '05.01': PlanningWorkbenches, '05.02': PlanningWorkbenches, '05.03': PlanningWorkbenches, '05.04': PlanningWorkbenches, '06.01': PlanningWorkbenches, '06.02': PlanningWorkbenches, '06.03': PlanningWorkbenches, '07.01': PlanningWorkbenches, '07.02': PlanningWorkbenches, '07.03': PlanningWorkbenches, '08.01': PlanningWorkbenches, '08.02': PlanningWorkbenches, '08.03': PlanningWorkbenches,
  '09.01': EngineeringWorkbenches, '09.02': EngineeringWorkbenches, '09.03': EngineeringWorkbenches, '10.01': EngineeringWorkbenches, '10.02': EngineeringWorkbenches, '10.03': EngineeringWorkbenches, '12.01': EngineeringWorkbenches, '12.02': EngineeringWorkbenches, '12.03': EngineeringWorkbenches, '13.01': EngineeringWorkbenches, '13.02': EngineeringWorkbenches, '13.03': EngineeringWorkbenches, '14.01': EngineeringWorkbenches, '14.02': EngineeringWorkbenches, '14.03': EngineeringWorkbenches,
  '15.01': QualityWorkbenches, '15.02': QualityWorkbenches, '15.03': QualityWorkbenches, '16.01': QualityWorkbenches, '16.02': QualityWorkbenches, '16.03': QualityWorkbenches, '17.01': QualityWorkbenches, '17.02': QualityWorkbenches, '17.03': QualityWorkbenches, '18.01': QualityWorkbenches, '18.02': QualityWorkbenches, '18.03': QualityWorkbenches,
  '19.01': ReleaseWorkbenches, '19.02': ReleaseWorkbenches, '19.03': ReleaseWorkbenches, '21.01': ReleaseWorkbenches, '21.02': ReleaseWorkbenches, '21.03': ReleaseWorkbenches, '22.01': ReleaseWorkbenches, '22.02': ReleaseWorkbenches, '22.03': ReleaseWorkbenches,
} satisfies Record<LiveLesson, ComponentType<WorkbenchProps>>

export function LiveWorkbench({ id }: WorkbenchProps) {
  const Family = families[id]
  return <Family id={id} />
}
