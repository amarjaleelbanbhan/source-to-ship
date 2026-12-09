import type { LiveLesson } from '@/course/live'
import { HttpLedger, AgentGate, Network, Build, Rollback, Counter } from './reference-workbenches'
import { BoundaryWorkbench, HandlerWorkbench, TaskWorkbench } from './first-program'
import { ApprovalWorkbench, BriefWorkbench } from './agent-context'
import { ApiWorkbench, FilesWorkbench, PersistenceWorkbench, VisitWorkbench } from './web-workbenches'

import {
  AsyncWorkbench, ChatWorkbench, ClaimWorkbench, ConditionWorkbench, ContextWorkbench, FunctionWorkbench,
  LoopWorkbench, PredicateWorkbench, PromptWorkbench, SnippetWorkbench, TypesWorkbench,
} from './foundations'

import {
  AcceptanceWorkbench, ArchitectureWorkbench, BoundaryDesignWorkbench, ClassificationWorkbench, DecisionWorkbench,
  EvidenceWorkbench, FeasibilityWorkbench, InvariantWorkbench, JourneyWorkbench, LayoutWorkbench, ProblemsWorkbench,
  SaveWorkbench, ScopeWorkbench,
} from './planning-workbenches'

import { EnvironmentWorkbench, InstallWorkbench, PortWorkbench, GitIndexWorkbench, GitBranchWorkbench, HygieneWorkbench, BaselineWorkbench, PatchWorkbench, HandoffWorkbench, CreateWorkbench, EditWorkbench, SchemaWorkbench, ReproduceWorkbench, BreakpointWorkbench, RefactorWorkbench } from './engineering-workbenches'

import { AuditWorkbench, AssertionWorkbench, FindingWorkbench, OracleWorkbench, LevelWorkbench, IsolationWorkbench, TraceEvidenceWorkbench, MeasureWorkbench, CandidateWorkbench, OwnerWorkbench, BindingWorkbench, ResidualWorkbench } from './quality-workbenches'

import { TriggerWorkbench, GateWorkbench, WorkflowWorkbench, IncidentWorkbench, RestoreWorkbench, OwnershipWorkbench, CapstoneBriefWorkbench, DossierWorkbench, RubricWorkbench } from './release-workbenches'

export function LiveWorkbench({ id }: { id: LiveLesson }) {
  switch (id) {
    case '19.01': return <TriggerWorkbench />
    case '19.02': return <GateWorkbench />
    case '19.03': return <WorkflowWorkbench />
    case '21.01': return <IncidentWorkbench />
    case '21.02': return <RestoreWorkbench />
    case '21.03': return <OwnershipWorkbench />
    case '22.01': return <CapstoneBriefWorkbench />
    case '22.02': return <DossierWorkbench />
    case '22.03': return <RubricWorkbench />
    case '15.01': return <AuditWorkbench />
    case '15.02': return <AssertionWorkbench />
    case '15.03': return <FindingWorkbench />
    case '16.01': return <OracleWorkbench />
    case '16.02': return <LevelWorkbench />
    case '16.03': return <IsolationWorkbench />
    case '17.01': return <TraceEvidenceWorkbench />
    case '17.02': return <MeasureWorkbench />
    case '17.03': return <CandidateWorkbench />
    case '18.01': return <OwnerWorkbench />
    case '18.02': return <BindingWorkbench />
    case '18.03': return <ResidualWorkbench />
    case '09.01': return <EnvironmentWorkbench />
    case '09.02': return <InstallWorkbench />
    case '09.03': return <PortWorkbench />
    case '10.01': return <GitIndexWorkbench />
    case '10.02': return <GitBranchWorkbench />
    case '10.03': return <HygieneWorkbench />
    case '12.01': return <BaselineWorkbench />
    case '12.02': return <PatchWorkbench />
    case '12.03': return <HandoffWorkbench />
    case '13.01': return <CreateWorkbench />
    case '13.02': return <EditWorkbench />
    case '13.03': return <SchemaWorkbench />
    case '14.01': return <ReproduceWorkbench />
    case '14.02': return <BreakpointWorkbench />
    case '14.03': return <RefactorWorkbench />
    case '01.01': return <Counter />
    case '01.02': return <HandlerWorkbench />
    case '01.03': return <BoundaryWorkbench />
    case '01.04': return <TaskWorkbench />
    case '02.01': return <ClaimWorkbench />
    case '02.02': return <ContextWorkbench />
    case '02.03': return <PromptWorkbench />
    case '02.04': return <ChatWorkbench />
    case '02.05': return <SnippetWorkbench />
    case '03.01': return <TypesWorkbench />
    case '03.02': return <ConditionWorkbench />
    case '03.03': return <LoopWorkbench />
    case '03.04': return <FunctionWorkbench />
    case '03.05': return <AsyncWorkbench />
    case '03.06': return <PredicateWorkbench />
    case '04.01': return <FilesWorkbench />
    case '04.02': return <VisitWorkbench />
    case '04.03': return <ApiWorkbench />
    case '04.04': return <HttpLedger />
    case '04.05': return <PersistenceWorkbench />
    case '05.01': return <ProblemsWorkbench />
    case '05.02': return <EvidenceWorkbench />
    case '05.03': return <FeasibilityWorkbench />
    case '05.04': return <DecisionWorkbench />
    case '06.01': return <ClassificationWorkbench />
    case '06.02': return <ScopeWorkbench />
    case '06.03': return <AcceptanceWorkbench />
    case '07.01': return <JourneyWorkbench />
    case '07.02': return <LayoutWorkbench />
    case '07.03': return <SaveWorkbench />
    case '08.01': return <BoundaryDesignWorkbench />
    case '08.02': return <InvariantWorkbench />
    case '08.03': return <ArchitectureWorkbench />
    case '11.01': return <BriefWorkbench />
    case '11.02': return <AgentGate />
    case '11.03': return <ApprovalWorkbench />
    case '20.01': return <Network />
    case '20.02': return <Build />
    case '20.03': return <Rollback />
  }
}
